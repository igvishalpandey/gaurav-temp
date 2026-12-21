import { Activity, ArrowDown, CheckCircle2, CircuitBoard, Mail, MessageSquare } from "lucide-react";

export function AgentDemo() {
  return <div className="agent-demo"><div className="agent-demo-head"><CircuitBoard size={20} aria-hidden /><span>Workflow monitor</span><small>Example</small></div>
    <div className="agent-metrics"><span>Tasks handled<strong>248</strong></span><span>Avg. response<strong>12s</strong></span><span>Awaiting review<strong>3</strong></span></div>
    <ul>
      <li><MessageSquare size={17} aria-hidden /> Customer intake <span><CheckCircle2 size={15} aria-hidden /> Received</span></li>
      <li><Mail size={17} aria-hidden /> Team handoff <span><CheckCircle2 size={15} aria-hidden /> Sent</span></li>
      <li><Activity size={17} aria-hidden /> Exception review <span>Pending</span></li>
    </ul>
  </div>;
}

export function ChatDemo() {
  return <div className="demo-panel chat-demo"><p className="eyebrow">Example conversation</p><p>Can I arrange a visit on Friday?</p><p>Yes. What time works for you?</p><p>Could we do 3 pm?</p><div><ArrowDown size={15} aria-hidden /> Request sent to the team</div></div>;
}
