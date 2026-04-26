import fs from "fs";
import path from "path";
import { Vehicle, CustomerSubmission } from "./types";

const vehiclesPath = path.join(process.cwd(), "src/data/vehicles.json");
const submissionsPath = path.join(process.cwd(), "src/data/submissions.json");

function readJSON<T>(filePath: string): T[] {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

function writeJSON<T>(filePath: string, data: T[]): void {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

export function getVehicles(): Vehicle[] {
  return readJSON<Vehicle>(vehiclesPath);
}

export function getVehicleById(id: string): Vehicle | undefined {
  const vehicles = getVehicles();
  return vehicles.find((v) => v.id === id);
}

export function addVehicle(vehicle: Vehicle): Vehicle {
  const vehicles = getVehicles();
  vehicles.push(vehicle);
  writeJSON(vehiclesPath, vehicles);
  return vehicle;
}

export function updateVehicle(
  id: string,
  updates: Partial<Vehicle>
): Vehicle | null {
  const vehicles = getVehicles();
  const index = vehicles.findIndex((v) => v.id === id);
  if (index === -1) return null;
  vehicles[index] = { ...vehicles[index], ...updates, updatedAt: new Date().toISOString() };
  writeJSON(vehiclesPath, vehicles);
  return vehicles[index];
}

export function deleteVehicle(id: string): boolean {
  const vehicles = getVehicles();
  const filtered = vehicles.filter((v) => v.id !== id);
  if (filtered.length === vehicles.length) return false;
  writeJSON(vehiclesPath, filtered);
  return true;
}

export function getSubmissions(): CustomerSubmission[] {
  return readJSON<CustomerSubmission>(submissionsPath);
}

export function getSubmissionById(id: string): CustomerSubmission | undefined {
  const submissions = getSubmissions();
  return submissions.find((s) => s.id === id);
}

export function addSubmission(
  submission: CustomerSubmission
): CustomerSubmission {
  const submissions = getSubmissions();
  submissions.push(submission);
  writeJSON(submissionsPath, submissions);
  return submission;
}

export function updateSubmissionStatus(
  id: string,
  status: CustomerSubmission["status"]
): CustomerSubmission | null {
  const submissions = getSubmissions();
  const index = submissions.findIndex((s) => s.id === id);
  if (index === -1) return null;
  submissions[index].status = status;
  writeJSON(submissionsPath, submissions);
  return submissions[index];
}
