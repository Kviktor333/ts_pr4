import { Professor } from "../types";
import { professors } from "../data/store";

export function addProfessor(professor: Professor): void {
    professors.push(professor);
    console.log(`Prof. ${professor.name} added.`);
}