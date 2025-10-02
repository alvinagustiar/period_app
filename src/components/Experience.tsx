// 'use client';

// import { motion } from 'framer-motion';
// import { Briefcase, Users, Code, Award, Calendar, MapPin } from 'lucide-react';
// import { experiences } from '@/lib/data';

// const Experience = () => {
//   const getExperienceIcon = (type: string) => {
//     switch (type) {
//       case 'Kepemimpinan':
//         return <Users size={24} />;
//       case 'Pengajaran':
//         return <Award size={24} />;
//       case 'Teknis':
//         return <Code size={24} />;
//       default:
//         return <Briefcase size={24} />;
//     }
//   };

//   const getExperienceColor = (type: string) => {
//     switch (type) {
//       case 'Kepemimpinan':
//         return 'from-purple-500 to-pink-500';
//       case 'Pengajaran':
//         return 'from-emerald-500 to-teal-500';
//       case 'Teknis':
//         return 'from-blue-500 to-cyan-500';
//       default:
//         return 'from-slate-500 to-slate-600';
//     }
//   };

//   const getTypeColor = (type: string) => {
//     switch (type) {
//       case 'Kepemimpinan':
//         return 'text-purple-400';
//       case 'Pengajaran':
//         return 'text-emerald-400';
//       case 'Teknis':
//         return 'text-blue-400';
//       default:
//         return 'text-slate-400';
//     }
//   };

//   const experienceTypes = ['Kepemimpinan', 'Pengajaran', 'Teknis'];

//   return (
//     <section id="experience" className="section bg-slate-800">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="section-title">Pengalaman & Perjalanan</h2>
//           <p className="section-subtitle">
//             Perjalanan profesional saya melalui peran kepemimpinan, pengajaran, dan teknis
//           </p>
//         </motion.div>

//         <div className="space-y-12">
//           {experienceTypes.map((type, typeIndex) => {
//             const typeExperiences = experiences.filter(exp => exp.type === type);
            
//             if (typeExperiences.length === 0) return null;

//             return (
//               <motion.div
//                 key={type}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: typeIndex * 0.2, duration: 0.8 }}
//                 viewport={{ once: true }}
//                 className="space-y-8"
//               >
//                 {/* Experience Type Header */}
//                 <div className="flex items-center space-x-4 mb-8">
//                   <div className={`p-3 rounded-lg bg-gradient-to-r ${getExperienceColor(type)}`}>
//                     <div className="text-white">
//                       {getExperienceIcon(type)}
//                     </div>
//                   </div>
//                   <div>
//                     <h3 className="text-2xl font-bold text-white">Pengalaman {type}</h3>
//                     <p className="text-slate-400">
//                       {typeExperiences.length} posisi
//                     </p>
//                   </div>
//                 </div>

//                 {/* Timeline */}
//                 <div className="relative">
//                   {/* Timeline Line */}
//                   <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-700"></div>

//                   <div className="space-y-8">
//                     {typeExperiences.map((experience, expIndex) => (
//                       <motion.div
//                         key={experience.id}
//                         initial={{ opacity: 0, x: -30 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         transition={{ 
//                           delay: typeIndex * 0.2 + expIndex * 0.1, 
//                           duration: 0.6 
//                         }}
//                         viewport={{ once: true }}
//                         className="relative pl-16"
//                       >
//                         {/* Timeline Dot */}
//                         <div className={`absolute left-4 top-0 w-4 h-4 bg-gradient-to-r ${getExperienceColor(experience.type)} rounded-full border-4 border-slate-800`}></div>

//                         {/* Experience Card */}
//                         <div className="card p-6 hover:border-cyan-400/50">
//                           <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
//                             <div>
//                               <h4 className="text-xl font-bold text-white mb-1">
//                                 {experience.title}
//                               </h4>
//                               <p className="text-slate-400 font-medium">
//                                 {experience.company}
//                               </p>
//                             </div>
//                             <div className="flex items-center space-x-4 mt-2 lg:mt-0">
//                               <div className="flex items-center space-x-1 text-slate-400">
//                                 <Calendar size={16} />
//                                 <span className="text-sm">{experience.period}</span>
//                               </div>
//                               <span className={`px-3 py-1 rounded-full text-xs font-medium bg-slate-800 border border-slate-700 ${getTypeColor(experience.type)}`}>
//                                 {experience.type}
//                               </span>
//                             </div>
//                           </div>

//                           {/* Experience Description */}
//                           <div className="space-y-3">
//                             {experience.description.map((desc, descIndex) => (
//                               <div key={descIndex} className="flex items-start space-x-3">
//                                 <span className="text-cyan-400 text-xs mt-2">•</span>
//                                 <p className="text-slate-300 text-sm leading-relaxed flex-1">
//                                   {desc}
//                                 </p>
//                               </div>
//                             ))}
//                           </div>

//                           {/* Experience Highlights */}
//                           <div className="mt-6 pt-4 border-t border-slate-700">
//                             <div className="flex flex-wrap gap-2">
//                               {experience.description.slice(0, 2).map((highlight, highlightIndex) => (
//                                 <span
//                                   key={highlightIndex}
//                                   className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs text-cyan-400 font-medium"
//                                 >
//                                   {highlight.split(' ').slice(0, 3).join(' ')}...
//                                 </span>
//                               ))}
//                             </div>
//                           </div>
//                         </div>
//                       </motion.div>
//                     ))}
//                   </div>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>

//         {/* Experience Summary */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.8, duration: 0.8 }}
//           viewport={{ once: true }}
//           className="mt-16 card p-8"
//         >
//           <h3 className="text-2xl font-bold mb-6 gradient-text text-center">
//             Ringkasan Pengalaman
//           </h3>
//           <div className="grid md:grid-cols-3 gap-6">
//             <div className="text-center">
//               <div className="text-3xl font-bold text-purple-400 mb-2">
//                 {experiences.filter(exp => exp.type === 'Kepemimpinan').length}
//               </div>
//               <div className="text-slate-400 text-sm">Peran Kepemimpinan</div>
//             </div>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-emerald-400 mb-2">
//                 {experiences.filter(exp => exp.type === 'Pengajaran').length}
//               </div>
//               <div className="text-slate-400 text-sm">Pengalaman Mengajar</div>
//             </div>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-blue-400 mb-2">
//                 {experiences.filter(exp => exp.type === 'Teknis').length}
//               </div>
//               <div className="text-slate-400 text-sm">Peran Teknis</div>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Experience; 