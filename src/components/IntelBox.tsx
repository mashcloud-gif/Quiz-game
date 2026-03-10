import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'

interface IntelBoxProps {
  text: string
}

export default function IntelBox({ text }: IntelBoxProps) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="mt-4 overflow-hidden rounded-r-lg border border-military-card-border border-l-[3px] border-l-military-gold bg-military-card/90 p-3 backdrop-blur-md sm:p-4"
    >
      <div className="mb-2 flex items-center gap-2">
        <FileText size={14} className="text-military-gold" />
        <span className="text-xs font-bold uppercase tracking-widest text-military-gold">
          Историческая справка
        </span>
      </div>
      <p className="text-sm leading-relaxed text-military-muted">{text}</p>
    </motion.div>
  )
}
