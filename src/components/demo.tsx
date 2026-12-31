"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useState } from "react";
import { Activity, RotateCw, ArrowDown, CheckCircle2, CircuitBoard, Mail, MessageSquare } from "lucide-react";

export function AgentDemo() {
  const [run, setRun] = useState(0);
  const reduced = useReducedMotion();
  const stages = [
    { icon: MessageSquare, name: "Customer intake", status: "Received" },
    { icon: Mail, name: "Team handoff", status: "Sent" },
    { icon: Activity, name: "Exception review", status: "Pending" },
  ];
  return <div className="agent-demo"><div className="agent-demo-head"><CircuitBoard size={20} aria-hidden /><span>Workflow monitor</span><small>Example</small></div>
    <div className="agent-metrics"><span>Tasks handled<strong>—</strong></span><span>Avg. response<strong>—</strong></span><span>Awaiting review<strong>—</strong></span></div>
    <ul key={run}>
      {stages.map(({ icon: Icon, name, status }, index) =>
        <motion.li key={name} initial={false}
          whileInView={reduced ? {} : { opacity: [.45, 1], x: [-8, 0] }}
          viewport={{ once: true }} transition={{ delay: index * .52, duration: .4 }}>
          <Icon size={17} aria-hidden /> {name}
          <motion.span initial={false} whileInView={reduced ? {} : { scale: [.85, 1.12, 1], color: ["#aaa", "#ff7781", "#fff"] }}
            viewport={{ once: true }} transition={{ delay: index * .52 + .22, duration: .42 }}>
            {index < 2 && <CheckCircle2 size={15} aria-hidden />} {status}
          </motion.span>
        </motion.li>)}
    </ul>
    <button type="button" className="replay-flow" onClick={() => setRun(value => value + 1)}>
      <RotateCw size={15} aria-hidden /> Replay example
    </button>
  </div>;
}

export function ChatDemo() {
  return <div className="demo-panel chat-demo"><p className="eyebrow">Example conversation</p><p>Can I arrange a visit on Friday?</p><p>Yes. What time works for you?</p><p>Could we do 3 pm?</p><div><ArrowDown size={15} aria-hidden /> Request sent to the team</div></div>;
}
