"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Slider } from "@/components/ui/slider"
import { TrendingDown, TrendingUp, AlertTriangle, CheckCircle2 } from "@/components/icons"

// ─── Model constants (industry-calibrated) ───────────────────────────────────
const GHOST_SEAT_RATE          = 0.22   // 22% of seat-trips run empty
const TRIPS_PER_VEHICLE_MONTH  = 66     // 3 routes/day × 22 workdays
const SEATS_PER_VEHICLE        = 8
const COST_PER_SEAT_TRIP       = 3.20   // USD
const ADMIN_OVERHEAD_PER_EMP   = 10.50  // USD/employee/month on transit admin
const ROUTE_REDUNDANCY_RATE    = 0.14   // 14% of routes overlap
const AVG_VEHICLE_MONTHLY_COST = 1_800  // USD
const TRAFLINQ_EFFICIENCY_GAIN = 0.68   // 68% leakage reduction

function formatCurrency(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000)     return `$${(n / 1_000).toFixed(1)}K`
  return `$${n.toFixed(0)}`
}

function formatNumber(n: number): string {
  return n.toLocaleString("en-US")
}

export function LeakageCalculator() {
  const [fleetSize,    setFleetSize]    = useState(50)
  const [employeeSize, setEmployeeSize] = useState(500)

  const metrics = useMemo(() => {
    const ghostSeatLoss      = fleetSize * TRIPS_PER_VEHICLE_MONTH * SEATS_PER_VEHICLE * GHOST_SEAT_RATE * COST_PER_SEAT_TRIP
    const routeRedundancy    = fleetSize * AVG_VEHICLE_MONTHLY_COST * ROUTE_REDUNDANCY_RATE
    const adminOverhead      = employeeSize * ADMIN_OVERHEAD_PER_EMP
    const monthlyLeakage     = ghostSeatLoss + routeRedundancy + adminOverhead
    const monthlyRecovery    = monthlyLeakage * TRAFLINQ_EFFICIENCY_GAIN
    const annualVariance     = monthlyRecovery * 12
    const efficiencyVariance = TRAFLINQ_EFFICIENCY_GAIN * 100

    // Breakdown percentages
    const ghostPct    = ghostSeatLoss   / monthlyLeakage
    const routePct    = routeRedundancy / monthlyLeakage
    const adminPct    = adminOverhead   / monthlyLeakage

    return { ghostSeatLoss, routeRedundancy, adminOverhead, monthlyLeakage, monthlyRecovery, annualVariance, efficiencyVariance, ghostPct, routePct, adminPct }
  }, [fleetSize, employeeSize])

  return (
    <section
      id="leakage-calculator"
      className="relative py-24 sm:py-32 bg-background overflow-hidden border-t border-border"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl leading-tight">
            How much is slipping through?
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Input your fleet and workforce parameters. The model surfaces your projected monthly leakage and the efficiency variance Traflinq closes.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* ── Left: Inputs ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="rounded-2xl border border-border bg-card p-8"
          >
            <p className="text-xs text-muted-foreground font-medium mb-8">
              Fleet Parameters
            </p>

            {/* Fleet Size */}
            <div className="mb-10">
              <div className="flex items-end justify-between mb-4">
                <div>
                  <label className="text-sm font-semibold text-foreground">Fleet Size</label>
                  <p className="text-xs text-muted-foreground mt-0.5">Total vehicles in managed operation</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-brand-ink tabular-nums">{formatNumber(fleetSize)}</span>
                  <span className="text-xs text-muted-foreground ml-1">vehicles</span>
                </div>
              </div>
              <Slider
                min={5}
                max={500}
                step={5}
                value={[fleetSize]}
                onValueChange={([v]) => setFleetSize(v)}
                className="[&_[data-slot=slider-thumb]]:border-brand [&_[data-slot=slider-thumb]]:bg-primary [&_[data-slot=slider-range]]:bg-primary"
              />
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>5</span>
                <span>500</span>
              </div>
            </div>

            {/* Employee Size */}
            <div className="mb-8">
              <div className="flex items-end justify-between mb-4">
                <div>
                  <label className="text-sm font-semibold text-foreground">Workforce Size</label>
                  <p className="text-xs text-muted-foreground mt-0.5">Total employees served by transit</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-brand-ink tabular-nums">{formatNumber(employeeSize)}</span>
                  <span className="text-xs text-muted-foreground ml-1">employees</span>
                </div>
              </div>
              <Slider
                min={50}
                max={10000}
                step={50}
                value={[employeeSize]}
                onValueChange={([v]) => setEmployeeSize(v)}
                className="[&_[data-slot=slider-thumb]]:border-brand [&_[data-slot=slider-thumb]]:bg-primary [&_[data-slot=slider-range]]:bg-primary"
              />
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>50</span>
                <span>10,000</span>
              </div>
            </div>

            {/* Leakage breakdown bars */}
            <div className="mt-8 pt-6 border-t border-border space-y-4">
              <p className="text-xs text-muted-foreground font-medium">Leakage Sources</p>

              {[
                { label: "Ghost Seat Utilisation", pct: metrics.ghostPct, value: metrics.ghostSeatLoss },
                { label: "Route Redundancy",        pct: metrics.routePct, value: metrics.routeRedundancy },
                { label: "Admin Overhead",          pct: metrics.adminPct, value: metrics.adminOverhead },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-muted-foreground">{item.label}</span>
                    <span className="text-xs text-fg-secondary tabular-nums">{formatCurrency(item.value)}/mo</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-subtle overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-brand/60"
                      initial={{ width: 0 }}
                      animate={{ width: `${item.pct * 100}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Right: Output ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="space-y-5"
          >
            {/* Projected Monthly Leakage */}
            <div className="rounded-2xl border border-danger-ink/10 bg-danger-ink/[0.04] p-7">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-medium">
                    Projected Monthly Leakage
                  </p>
                  <motion.p
                    key={metrics.monthlyLeakage}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 text-4xl font-bold text-foreground tabular-nums"
                  >
                    {formatCurrency(metrics.monthlyLeakage)}
                  </motion.p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    leaving your operation unrecovered
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-danger-ink/10 border border-danger-ink/20">
                  <TrendingDown className="h-5 w-5 text-danger-ink" />
                </div>
              </div>
            </div>

            {/* Monthly Recovery with Traflinq */}
            <div className="rounded-2xl border border-brand/20 bg-brand/[0.05] p-7">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-brand-ink font-medium">
                    Monthly Recovery with Traflinq
                  </p>
                  <motion.p
                    key={metrics.monthlyRecovery}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 text-4xl font-bold text-brand-ink tabular-nums"
                  >
                    {formatCurrency(metrics.monthlyRecovery)}
                  </motion.p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    recovered per month through automated governance
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-brand/10 border border-brand/30">
                  <TrendingUp className="h-5 w-5 text-brand-ink" />
                </div>
              </div>
            </div>

            {/* Annual Variance */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-xs text-muted-foreground font-medium mb-2">
                  Annual Variance
                </p>
                <motion.p
                  key={metrics.annualVariance}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl font-bold text-foreground tabular-nums"
                >
                  {formatCurrency(metrics.annualVariance)}
                </motion.p>
                <p className="text-xs text-muted-foreground mt-1">per annum recoverable</p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-xs text-muted-foreground font-medium mb-2">
                  Efficiency Variance
                </p>
                <div className="flex items-end gap-1 mt-1">
                  <span className="text-2xl font-bold text-brand-ink tabular-nums">
                    {metrics.efficiencyVariance.toFixed(0)}%
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">operational improvement</p>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
              <CheckCircle2 className="h-4 w-4 text-brand-ink mt-0.5 shrink-0" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                Projections based on industry-calibrated benchmarks: 22% ghost-seat rate, 14% route redundancy, and $10.50 per-employee admin overhead. Actual variance is validated post-onboarding against your telemetry data.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
