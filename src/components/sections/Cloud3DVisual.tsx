import { motion, useReducedMotion } from 'motion/react';
import { Cloud, Database, Lock, Network, Server, Zap } from 'lucide-react';

const cloudNodes = [
  { id: 'vpc', label: 'VPC & Route 53', icon: Network, x: '14%', y: '22%' },
  { id: 'iam', label: 'IAM & KMS', icon: Lock, x: '68%', y: '18%' },
  { id: 'compute', label: 'EC2 & Lambda', icon: Zap, x: '20%', y: '68%' },
  { id: 'storage', label: 'S3 & RDS', icon: Database, x: '70%', y: '68%' },
];

/**
 * Floating 3D-perspective cloud infrastructure node diagram reflecting
 * verified AWS Academy Cloud Foundations & Cloud Architecting modules.
 */
export function Cloud3DVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-black bg-black p-4 [perspective:900px] dark:border-[#F0B31C]/35 dark:bg-[#10100C]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F0B31C]/18 blur-2xl"
      />

      <div className="flex items-center justify-between font-label text-[10px] font-bold tracking-[0.14em] text-white/65 uppercase">
        <span className="inline-flex items-center gap-1.5">
          <Server className="h-3 w-3 text-[#F0B31C]" />
          <span>AWS Academy Cloud Topology</span>
        </span>
        <span className="text-[#F0B31C]">Verified Curriculum</span>
      </div>

      {/* Connected SVG lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 180"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <line x1="95" y1="54" x2="200" y2="95" stroke="#F0B31C" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="295" y1="50" x2="200" y2="95" stroke="#C8920A" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="110" y1="138" x2="200" y2="95" stroke="#C8920A" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="295" y1="138" x2="200" y2="95" stroke="#F0B31C" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>

      {/* Center Cloud Core */}
      <motion.div
        animate={
          prefersReducedMotion ? undefined : { y: [-3, 3, -3] }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border-2 border-[#F0B31C] bg-[#F0B31C] text-black shadow-lg"
      >
        <Cloud className="h-6 w-6" />
      </motion.div>

      {/* Floating Service Nodes */}
      {cloudNodes.map((node, i) => {
        const Icon = node.icon;
        return (
          <motion.div
            key={node.id}
            style={{ left: node.x, top: node.y }}
            animate={
              prefersReducedMotion
                ? undefined
                : { y: i % 2 === 0 ? [-3, 3, -3] : [3, -3, 3] }
            }
            transition={{
              duration: 3.6 + i * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute z-10 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#161611] px-2.5 py-1.5 font-mono text-[10px] font-medium text-white shadow-sm"
          >
            <Icon className="h-3 w-3 text-[#F0B31C]" />
            <span>{node.label}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
