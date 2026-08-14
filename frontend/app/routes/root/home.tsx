import React from "react";
import type { Route } from "../../+types/root";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";


export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link to="/" className="text-2xl font-bold">
            TaskHub
          </Link>

          <div className="flex items-center gap-4">
            <Link
              to="/sign-in"
              className="rounded-lg px-4 py-2 text-slate-300 hover:text-white"
            >
              Login
            </Link>

            <Link
              to="/sign-up"
              className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            Modern Project Management Platform
          </div>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Manage Projects.
            <br />
            <span className="text-blue-500">Build Together.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Plan projects, manage tasks, collaborate with your team, and
            track progress from one powerful workspace.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <Link
              to="/sign-up"
              className="rounded-lg bg-blue-600 px-7 py-3.5 font-semibold hover:bg-blue-700"
            >
              Start for Free
            </Link>

            <Link
              to="/sign-in"
              className="rounded-lg border border-slate-700 px-7 py-3.5 font-semibold hover:bg-slate-900"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-slate-800 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">
              Everything your team needs
            </h2>

            <p className="mt-3 text-slate-400">
              Organize your workflow and keep your team aligned.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Feature
              icon="📋"
              title="Task Management"
              description="Create, assign, prioritize and track tasks across your projects."
            />

            <Feature
              icon="👥"
              title="Team Collaboration"
              description="Work together with your team using shared workspaces and projects."
            />

            <Feature
              icon="📊"
              title="Project Analytics"
              description="Monitor project progress and understand your team's performance."
            />
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="bg-slate-900 px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold">
            From idea to completion
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-4">
            <Step number="01" title="Create Workspace" />
            <Step number="02" title="Create Project" />
            <Step number="03" title="Assign Tasks" />
            <Step number="04" title="Track Progress" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center">
        <h2 className="text-4xl font-bold">
          Ready to organize your projects?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-slate-400">
          Create your workspace and start collaborating with your team today.
        </p>

        <Link
          to="/sign-up"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3.5 font-semibold hover:bg-blue-700"
        >
          Create Your Workspace
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <p className="font-semibold">TaskHub</p>

          <p className="text-sm text-slate-500">
            © 2026 TaskHub. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-7 transition hover:-translate-y-1 hover:border-blue-500/50">
      <div className="mb-5 text-3xl">{icon}</div>

      <h3 className="text-xl font-semibold">{title}</h3>

      <p className="mt-3 leading-7 text-slate-400">
        {description}
      </p>
    </div>
  );
}

function Step({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div>
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 font-bold">
        {number}
      </div>

      <h3 className="mt-4 font-semibold">{title}</h3>
    </div>
  );
}
