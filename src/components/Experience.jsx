import { MdWork } from "react-icons/md";
import formalExperience from "../data/formalExperience.json";
import FormalExperienceItem from "./FormalExperienceItem";
import { useState, lazy, Suspense, useEffect } from "react";
import AnimateOnScroll from './AnimateOnScroll';
import LoadingSpinner from './LoadingSpinner';
import { countDistinctMonths, sortByMostRecent } from "../utils/experience";

// Importación dinámica
const ExperiencesModal = lazy(() => import('./ExperiencesModal'));

function Experience({ setMonthsWorked }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const companies = formalExperience.experiences;
    const numRoles = companies.reduce((total, c) => total + c.positions.length, 0);
    const latestCompanies = [...companies].sort(sortByMostRecent).slice(0, 3);

    // Meses totales trabajados (sin doble conteo de meses solapados)
    useEffect(() => {
        setMonthsWorked(countDistinctMonths(companies.flatMap((c) => c.positions)));
    }, [setMonthsWorked, companies]);

    return (
        <div>
            <AnimateOnScroll direction="fromLeft">
                <h2 className='text-5xl font-bold mb-8 lg:text-6xl text-(--text-primary)'>EXPERIENCE</h2>
            </AnimateOnScroll>
            
            <AnimateOnScroll direction="fromRight" delay={0.2}>
                <p className="main-text">Professional journey through work, projects and learning experiences</p>
            </AnimateOnScroll>

            <section className="mt-16">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                    <AnimateOnScroll direction="fromLeft" delay={0.3}>
                        <div>
                            <h3 className="text-4xl font-semibold text-(--text-primary) mt-8">PROFESSIONAL JOURNEY</h3>
                            <p className="mt-4 mb-4 text-(--text-tertiary) text-[1.4rem]">{companies.length} {companies.length === 1 ? "company" : "companies"} • {numRoles} {numRoles === 1 ? "role" : "roles"} • Latest:</p>
                        </div>
                    </AnimateOnScroll>
                    
                    <AnimateOnScroll direction="fromRight" delay={0.4}>
                        <div>
                            <button
                                className="education__all-courses-btn"
                                onClick={() => setIsModalOpen(true)}
                            >
                                <MdWork size={16} />View All Experiences
                            </button>
                        </div>
                    </AnimateOnScroll>
                </div>

                <div className="mt-8 flex flex-col gap-8">
                    {latestCompanies.map((item, index) => (
                        <AnimateOnScroll 
                            key={item.company}
                            direction="fromBottom" 
                            delay={0.1 * index}
                        >
                            <div className="relative pl-4 border-l-2 pb-8 pt-2 border-(--text-primary) md:pl-8 md:border-l-3">
                                <div className="absolute left-[-7px] -top-0.5 w-5 h-5 bg-(--text-primary) rounded-full lg:left-[-7px] xl:left[-5px]" />
                                <FormalExperienceItem experience={item} />
                            </div>
                        </AnimateOnScroll>
                    ))}
                </div>
            </section>
            
            {/* Modal para todas las experiencias - Con el spinner personalizado */}
            <Suspense fallback={<LoadingSpinner />}>
                <ExperiencesModal 
                    isOpen={isModalOpen} 
                    onClose={() => setIsModalOpen(false)} 
                />
            </Suspense>
        </div>
    );
}

export default Experience;