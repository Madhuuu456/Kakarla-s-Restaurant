import { motion } from "framer-motion";

export default function FeatureCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group bg-[#FFF8EF] border border-[#EDE3D5] hover:border-[#D6A84B]/60 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
    >
      <div className="w-12 h-12 rounded-xl bg-[#591D25]/8 group-hover:bg-[#591D25] text-[#591D25] group-hover:text-[#D6A84B] flex items-center justify-center mb-4 transition-colors duration-300">
        {Icon && <Icon className="w-6 h-6" strokeWidth={1.8} />}
      </div>
      <h3 className="font-serif text-xl font-semibold text-[#191719] mb-2">
        {title}
      </h3>
      <p className="text-sm text-[#191719]/75 leading-relaxed">{description}</p>
    </motion.div>
  );
}
