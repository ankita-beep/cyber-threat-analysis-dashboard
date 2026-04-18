/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  AlertTriangle, 
  Activity, 
  Globe as GlobeIcon, 
  Terminal, 
  Zap, 
  Lock, 
  Search,
  ChevronRight,
  BarChart3
} from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Globe } from './components/Globe';

// --- Sub-components ---

const StatCard = ({ label, value, icon: Icon, trend }: { label: string, value: string, icon: any, trend?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="cyber-card flex flex-col gap-2"
  >
    <div className="flex justify-between items-start">
      <span className="text-xs font-mono text-white/50 uppercase tracking-wider">{label}</span>
      <Icon className="w-4 h-4 text-cyber-orange" />
    </div>
    <div className="flex items-baseline gap-2">
      <span className="text-2xl font-bold cyber-glow">{value}</span>
      {trend && <span className="text-[10px] text-cyber-orange/60 font-mono">{trend}</span>}
    </div>
    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-2">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: '70%' }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="h-full bg-cyber-orange shadow-[0_0_8px_rgba(255,102,0,0.5)]"
      />
    </div>
  </motion.div>
);

const ActivityLog = ({ logs }: { logs: any[] }) => (
  <div className="cyber-card flex-1 flex flex-col gap-3 overflow-hidden">
    <div className="flex items-center justify-between border-b border-white/5 pb-2">
      <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
        <Terminal className="w-4 h-4 text-cyber-orange" />
        Recent Activity Logs
      </h3>
      <span className="text-[10px] font-mono text-white/30">LIVE FEED</span>
    </div>
    <div className="flex-1 overflow-y-auto pr-2 space-y-2 font-mono text-[11px]">
      {logs.map((log, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex gap-3 text-white/70 hover:text-cyber-orange transition-colors cursor-default group"
        >
          <span className="text-cyber-orange/60 shrink-0">{log.time}</span>
          <span className="group-hover:translate-x-1 transition-transform">{log.message}</span>
        </motion.div>
      ))}
    </div>
  </div>
);

const AttackTypeItem = ({ label, percentage }: { label: string, percentage: number }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-[10px] font-mono uppercase tracking-tighter">
      <span className="text-white/60">{label}</span>
      <span className="text-cyber-orange">{percentage}%</span>
    </div>
    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, delay: 0.5 }}
        className="h-full bg-cyber-orange/80"
      />
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [logs, setLogs] = useState([
    { time: '10:32', message: 'Suspicious login attempt from 192.168.1.45' },
    { time: '10:35', message: 'Malware detected in encrypted payload' },
    { time: '10:40', message: 'Port scan detected on firewall node 7' },
    { time: '10:42', message: 'DDoS attack mitigated on edge server' },
    { time: '10:45', message: 'Unauthorized access to database cluster B' },
    { time: '10:48', message: 'SSL certificate mismatch on proxy-02' },
    { time: '10:50', message: 'High volume traffic from unknown origin' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const time = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
      const messages = [
        'Brute force attack blocked',
        'Firewall rules updated',
        'New threat signature identified',
        'Database integrity check passed',
        'Network latency spike detected',
      ];
      const newMessage = {
        time,
        message: messages[Math.floor(Math.random() * messages.length)]
      };
      setLogs(prev => [newMessage, ...prev.slice(0, 10)]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col bg-cyber-bg relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-gradient-bg pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />

      {/* Header */}
      <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 shrink-0 z-10 bg-cyber-bg/50 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-cyber-orange flex items-center justify-center shadow-[0_0_15px_rgba(255,102,0,0.3)]">
            <Shield className="w-5 h-5 text-cyber-orange" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tighter uppercase cyber-glow">Cyber Threat Analysis</h1>
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Global Security Operations Center</p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-mono text-white/40 uppercase">System Status</span>
            <span className="text-xs font-bold text-green-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              OPERATIONAL
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-mono text-white/40 uppercase">Risk Level</span>
            <span className="text-xs font-bold text-cyber-orange">CRITICAL</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 grid grid-cols-12 gap-6 p-6 overflow-hidden">
        
        {/* Left Column: Holographic Visual */}
        <div className="col-span-12 lg:col-span-5 relative flex items-center justify-center cyber-card bg-transparent border-none">
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <div className="w-[80%] h-[80%] border border-cyber-orange/30 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute w-[90%] h-[90%] border border-cyber-orange/10 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
          </div>
          
          <div className="w-full h-full relative">
            {/* Large Holographic Globe */}
            <div className="absolute inset-0 z-0">
              <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 3]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} color="#ff6600" intensity={2} />
                <Globe />
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
              </Canvas>
            </div>

            {/* HUD Overlays */}
            <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 z-10">
              <div className="flex justify-between">
                <div className="space-y-1">
                  <div className="text-[10px] font-mono text-cyber-orange/60">SCANNING_COORDINATES</div>
                  <div className="text-xs font-mono">40.7128° N, 74.0060° W</div>
                </div>
                <div className="text-right space-y-1">
                  <div className="text-[10px] font-mono text-cyber-orange/60">ENCRYPTION_STRENGTH</div>
                  <div className="text-xs font-mono">AES-256 BIT</div>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="cyber-card bg-cyber-orange/5 border-cyber-orange/20 py-2 px-6 rounded-full flex items-center gap-4">
                  <Activity className="w-4 h-4 text-cyber-orange animate-pulse" />
                  <span className="text-xs font-bold tracking-widest uppercase">Threat Activity Over Time</span>
                </div>
              </div>

              <div className="flex justify-between items-end">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyber-orange rounded-full" />
                    <span className="text-[10px] font-mono">NODE_ACTIVE</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white/20 rounded-full" />
                    <span className="text-[10px] font-mono">NODE_IDLE</span>
                  </div>
                </div>
                <div className="w-32 h-32 border-2 border-white/5 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-cyber-orange/5 animate-pulse" />
                  <BarChart3 className="w-12 h-12 text-cyber-orange/40" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Dashboard Data */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-6 overflow-hidden">
          
          {/* Top Stats */}
          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Threats Detected" value="124" icon={AlertTriangle} trend="+12% vs last hour" />
            <StatCard label="Active Alerts" value="8" icon={Activity} trend="High Priority" />
            <StatCard label="Risk Level" value="HIGH" icon={Shield} />
          </div>

          {/* Middle Section: Overview & Visualization */}
          <div className="grid grid-cols-12 gap-6 flex-1 overflow-hidden">
            
            {/* Threat Overview */}
            <div className="col-span-12 md:col-span-4 flex flex-col gap-4">
              <div className="cyber-card flex-1 flex flex-col gap-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/50 border-b border-white/5 pb-2">Threat Overview</h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="text-[10px] font-mono text-white/40 uppercase">Total Threats</div>
                    <div className="text-xl font-bold">2.7M</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-white/40 uppercase">Active Alerts</div>
                    <div className="text-xl font-bold">128</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-white/40 uppercase">Risk Level</div>
                    <div className="text-xl font-bold text-cyber-orange">HIGH</div>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-white/5">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-3">Top Sources</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span>USA</span>
                      <span className="text-cyber-orange">32%</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-mono">
                      <span>China</span>
                      <span className="text-cyber-orange">21%</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-mono">
                      <span>Russia</span>
                      <span className="text-cyber-orange">18%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="cyber-card p-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-4">Attack Types</h3>
                <div className="space-y-4">
                  <AttackTypeItem label="Malware" percentage={45} />
                  <AttackTypeItem label="Phishing" percentage={30} />
                  <AttackTypeItem label="DDoS" percentage={25} />
                </div>
              </div>
            </div>

            {/* Activity Logs */}
            <div className="col-span-12 md:col-span-8 flex flex-col overflow-hidden">
              <ActivityLog logs={logs} />
            </div>
          </div>

          {/* Bottom Section: Quick Actions */}
          <div className="h-12 flex gap-4 shrink-0">
            <button className="flex-1 cyber-card py-0 flex items-center justify-center gap-2 hover:bg-cyber-orange/10 transition-colors group">
              <Lock className="w-4 h-4 text-cyber-orange" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Secure Network</span>
            </button>
            <button className="flex-1 cyber-card py-0 flex items-center justify-center gap-2 hover:bg-cyber-orange/10 transition-colors group">
              <Search className="w-4 h-4 text-cyber-orange" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Deep Scan</span>
            </button>
            <button className="flex-1 cyber-card py-0 flex items-center justify-center gap-2 hover:bg-cyber-orange/10 transition-colors group bg-cyber-orange/20 border-cyber-orange/40">
              <Zap className="w-4 h-4 text-cyber-orange" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Isolate Threat</span>
            </button>
          </div>
        </div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="h-8 border-t border-white/5 flex items-center justify-between px-6 shrink-0 bg-cyber-bg/80 backdrop-blur-sm z-10">
        <div className="flex items-center gap-4">
          <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest">System: AI_CORE_V4</span>
          <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest">Uptime: 142:12:45</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            <span className="text-[9px] font-mono text-white/50">SECURE_CONNECTION</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-cyber-orange rounded-full animate-pulse" />
            <span className="text-[9px] font-mono text-white/50">DATA_STREAM_ACTIVE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
