import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  initialProfileData,
  initialSkillsData,
  initialProjectsData,
  initialCertificationsData,
  initialInternshipsData,
  initialAchievementsData,
  initialActivityLogData,
} from '../utils/sampleData';
import { calendarDay } from '../utils/formatters';
import { useToast } from './ToastContext';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [profile, setProfile] = useLocalStorage('sst_profile', initialProfileData);
  const [skills, setSkills] = useLocalStorage('sst_skills', initialSkillsData);
  const [projects, setProjects] = useLocalStorage('sst_projects', initialProjectsData);
  const [certifications, setCertifications] = useLocalStorage('sst_certifications', initialCertificationsData);
  const [internships, setInternships] = useLocalStorage('sst_internships', initialInternshipsData);
  const [achievements, setAchievements] = useLocalStorage('sst_achievements', initialAchievementsData);
  const [activityLog, setActivityLog] = useLocalStorage('sst_activity_log', initialActivityLogData);

  const { addToast } = useToast();

  const logActivity = (action, item) => {
    const newLog = {
      id: 'act-' + Date.now(),
      date: calendarDay(),
      action,
      item,
    };
    setActivityLog((prev) => [newLog, ...prev]);
  };

  // --- SKILLS CRUD ---
  const addSkill = (skillData) => {
    const newSkill = { ...skillData, id: 'skill-' + Date.now() };
    setSkills((prev) => [newSkill, ...prev]);
    logActivity('Added Skill', skillData.name);
    addToast(`Skill "${skillData.name}" added successfully!`, 'success');
  };

  const updateSkill = (id, updatedData) => {
    setSkills((prev) => prev.map((item) => (item.id === id ? { ...item, ...updatedData } : item)));
    logActivity('Updated Skill', updatedData.name || 'Skill');
    addToast(`Skill updated successfully!`, 'success');
  };

  const deleteSkill = (id) => {
    const target = skills.find((s) => s.id === id);
    setSkills((prev) => prev.filter((item) => item.id !== id));
    logActivity('Deleted Skill', target?.name || 'Skill');
    addToast(`Skill deleted!`, 'info');
  };

  // --- PROJECTS CRUD ---
  const addProject = (projectData) => {
    const newProject = { ...projectData, id: 'proj-' + Date.now() };
    setProjects((prev) => [newProject, ...prev]);
    logActivity('Added Project', projectData.title);
    addToast(`Project "${projectData.title}" created!`, 'success');
  };

  const updateProject = (id, updatedData) => {
    setProjects((prev) => prev.map((item) => (item.id === id ? { ...item, ...updatedData } : item)));
    logActivity('Updated Project', updatedData.title || 'Project');
    addToast(`Project updated successfully!`, 'success');
  };

  const deleteProject = (id) => {
    const target = projects.find((p) => p.id === id);
    setProjects((prev) => prev.filter((item) => item.id !== id));
    logActivity('Deleted Project', target?.title || 'Project');
    addToast(`Project deleted!`, 'info');
  };

  // --- CERTIFICATIONS CRUD ---
  const addCertification = (certData) => {
    const newCert = { ...certData, id: 'cert-' + Date.now() };
    setCertifications((prev) => [newCert, ...prev]);
    logActivity('Earned Certificate', certData.name);
    addToast(`Certificate "${certData.name}" added!`, 'success');
  };

  const updateCertification = (id, updatedData) => {
    setCertifications((prev) => prev.map((item) => (item.id === id ? { ...item, ...updatedData } : item)));
    logActivity('Updated Certificate', updatedData.name || 'Certificate');
    addToast(`Certification updated!`, 'success');
  };

  const deleteCertification = (id) => {
    const target = certifications.find((c) => c.id === id);
    setCertifications((prev) => prev.filter((item) => item.id !== id));
    logActivity('Deleted Certificate', target?.name || 'Certificate');
    addToast(`Certification removed!`, 'info');
  };

  // --- INTERNSHIPS CRUD ---
  const addInternship = (internData) => {
    const newIntern = { ...internData, id: 'intern-' + Date.now() };
    setInternships((prev) => [newIntern, ...prev]);
    logActivity('Added Internship', `${internData.position} at ${internData.company}`);
    addToast(`Internship at ${internData.company} added!`, 'success');
  };

  const updateInternship = (id, updatedData) => {
    setInternships((prev) => prev.map((item) => (item.id === id ? { ...item, ...updatedData } : item)));
    logActivity('Updated Internship', updatedData.company || 'Internship');
    addToast(`Internship details updated!`, 'success');
  };

  const deleteInternship = (id) => {
    const target = internships.find((i) => i.id === id);
    setInternships((prev) => prev.filter((item) => item.id !== id));
    logActivity('Deleted Internship', target?.company || 'Internship');
    addToast(`Internship removed!`, 'info');
  };

  // --- ACHIEVEMENTS CRUD ---
  const addAchievement = (achieveData) => {
    const newAchieve = { ...achieveData, id: 'achieve-' + Date.now() };
    setAchievements((prev) => [newAchieve, ...prev]);
    logActivity('Added Achievement', achieveData.title);
    addToast(`Achievement "${achieveData.title}" added!`, 'success');
  };

  const updateAchievement = (id, updatedData) => {
    setAchievements((prev) => prev.map((item) => (item.id === id ? { ...item, ...updatedData } : item)));
    logActivity('Updated Achievement', updatedData.title || 'Achievement');
    addToast(`Achievement updated!`, 'success');
  };

  const deleteAchievement = (id) => {
    const target = achievements.find((a) => a.id === id);
    setAchievements((prev) => prev.filter((item) => item.id !== id));
    logActivity('Deleted Achievement', target?.title || 'Achievement');
    addToast(`Achievement deleted!`, 'info');
  };

  // --- PROFILE MANAGEMENT ---
  const updateProfile = (updatedProfile) => {
    setProfile((prev) => ({ ...prev, ...updatedProfile }));
    logActivity('Updated Profile', 'Student Personal Bio & Contact Info');
    addToast(`Profile saved successfully!`, 'success');
  };

  // --- SETTINGS & DATA RESET ---
  const resetAllData = () => {
    setProfile(initialProfileData);
    setSkills(initialSkillsData);
    setProjects(initialProjectsData);
    setCertifications(initialCertificationsData);
    setInternships(initialInternshipsData);
    setAchievements(initialAchievementsData);
    setActivityLog(initialActivityLogData);
    addToast(`All data reset to default sample data!`, 'warning');
  };

  const importJSONData = (imported) => {
    if (imported.profile) setProfile(imported.profile);
    if (imported.skills) setSkills(imported.skills);
    if (imported.projects) setProjects(imported.projects);
    if (imported.certifications) setCertifications(imported.certifications);
    if (imported.internships) setInternships(imported.internships);
    if (imported.achievements) setAchievements(imported.achievements);
    if (imported.activityLog) setActivityLog(imported.activityLog);
    addToast(`JSON data imported successfully!`, 'success');
  };

  return (
    <DataContext.Provider
      value={{
        profile,
        updateProfile,
        skills,
        addSkill,
        updateSkill,
        deleteSkill,
        projects,
        addProject,
        updateProject,
        deleteProject,
        certifications,
        addCertification,
        updateCertification,
        deleteCertification,
        internships,
        addInternship,
        updateInternship,
        deleteInternship,
        achievements,
        addAchievement,
        updateAchievement,
        deleteAchievement,
        activityLog,
        resetAllData,
        importJSONData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
