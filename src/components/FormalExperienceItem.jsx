import { MdOutlinePlace } from "react-icons/md";
import { FaRegCalendarAlt, FaRegClock } from "react-icons/fa";
import {
    countDistinctMonths,
    formatDate,
    formatMonths,
    monthsBetween,
    sortPositionsByMostRecent,
} from "../utils/experience";

const getColorForJobType = (type) => {
    switch (type) {
        case "Permanent":
        case "Freelance":
            return "bg-[var(--success-bg)] text-[var(--success)]";
        case "Company":
            return "bg-[var(--warning-bg)] text-[var(--warning)]";
        default:
            return "bg-[var(--error-bg)] text-[var(--error)]";
    }
};

const getColorForWorkingDay = (time) => {
    switch (time) {
        case "Full-time":
            return "bg-[var(--success-bg)] text-[var(--success)]";
        case "Part-time":
            return "bg-[var(--warning-bg)] text-[var(--warning)]";
        default:
            return "bg-[var(--error-bg)] text-[var(--error)]";
    }
};

// Una empresa con sus puestos agrupados (estilo LinkedIn).
// `visiblePositions` permite mostrar solo un subconjunto (p. ej. al filtrar) sin cambiar la duración total.
function FormalExperienceItem({ experience, visiblePositions }) {
    const { company, location, workMode, positions } = experience;
    const shown = [...(visiblePositions ?? positions)].sort(sortPositionsByMostRecent);
    const totalDuration = formatMonths(countDistinctMonths(positions));

    return (
        <div className="experience-item flex flex-col gap-4">
            <section className="experience-item__leading">
                <h4 className="experience-item__title">{company}</h4>
                <div className="experience-item__company-meta">
                    <span className="experience-item__info-container">
                        <FaRegClock size={14} />
                        <span className="experience-item__info-text">{totalDuration}</span>
                    </span>
                    <span className="experience-item__info-container">
                        <MdOutlinePlace size={16} />
                        <span className="experience-item__info-text">
                            {location}{workMode ? ` · ${workMode}` : ""}
                        </span>
                    </span>
                </div>
            </section>

            <ol className="experience-positions">
                {shown.map((position) => (
                    <li
                        key={`${position.title}-${position.startDate}`}
                        className="experience-position"
                    >
                        <div className="flex flex-wrap items-center gap-2">
                            <h5 className="experience-position__title">{position.title}</h5>
                            {position.endDate === "present" && (
                                <span className="experience-item__job-label bg-[var(--success-bg)] text-[var(--success)]">
                                    Current
                                </span>
                            )}
                        </div>

                        <div className="flex flex-wrap gap-2 mt-2">
                            <span className={`experience-item__job-label ${getColorForJobType(position.jobType)}`}>
                                {position.jobType}
                            </span>
                            <span className={`experience-item__job-label ${getColorForWorkingDay(position.workingDay)}`}>
                                {position.workingDay}
                            </span>
                        </div>

                        <div className="experience-position__dates">
                            <span className="experience-item__info-container">
                                <FaRegCalendarAlt size={14} />
                                <span className="experience-item__info-text">
                                    {formatDate(position.startDate)} - {formatDate(position.endDate)}
                                </span>
                            </span>
                            <span className="experience-item__info-container">
                                <FaRegClock size={14} />
                                <span className="experience-item__info-text">
                                    {formatMonths(monthsBetween(position.startDate, position.endDate))}
                                </span>
                            </span>
                        </div>

                        <div className="experience-item__description">
                            <p>{position.description}</p>
                            {position.keyAchievements.length > 0 && (
                                <span className="experience-item__achievements-title">Key Achievements</span>
                            )}
                            <ul>
                                {position.keyAchievements.map((achievement) => (
                                    <li key={achievement} className="experience-item__achievement">
                                        {achievement}
                                    </li>
                                ))}
                            </ul>
                            {position.technologies.length > 0 && (
                                <div className="experience-item__technologies">
                                    {position.technologies.map((tech) => (
                                        <span key={tech} className="experience-item__technology">{tech}</span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default FormalExperienceItem;
