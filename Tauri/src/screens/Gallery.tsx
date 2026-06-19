import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
type Project = {
    id: number;
    name: string;
    date: string;
};
export default function Gallery() {
    const [projects, setProjects] = useState<Project[]>([]);
    const addProject = () => {
        const newProject: Project = {
            id: Date.now(),
            name: "Новый проект",
            date: new Date().toLocaleDateString()
        };
        setProjects([...projects, newProject]);
    };
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ padding: "20px" }}
        >
            <h1>Галерея проектов</h1>
            <button
                onClick={addProject}
                style={{
                    marginTop: "10px",
                    marginBottom: "20px",
                    padding: "10px",
                    cursor: "pointer"
                }}
            >
                Создать проект
            </button>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "20px"
                }}
            >
                {projects.map((p) => (
                    <Link
                        key={p.id}
                        to={`/editor/${p.id}`}
                        style={{
                            textDecoration: "none",
                            color: "white"
                        }}
                    >
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            style={{
                                border: "1px solid gray",
                                borderRadius: "10px",
                                padding: "15px",
                                background: "#1e293b"
                            }}
                        >
                            <h3>{p.name}</h3>
                            <p>ID: {p.id}</p>
                            <p>{p.date}</p>
                        </motion.div>
                    </Link>
                ))}
            </div>
        </motion.div>
    );
}
