"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { ParameterScores } from "@/lib/scoring";
import { ChevronRight } from "lucide-react";

interface UserProfile {
  id: string;
  email: string;
  name: string | null;
  role: string;
  education_level: string | null;
  audience_type: string | null;
  phone: string | null;
}

interface DashboardScores extends ParameterScores {
  [key: string]: number;
}

const MAX_RIASEC = 5;
const MAX_INDIVIDUALITY = 6;
const MAX_SKILL = 24;

const PARAM_MAX_MAP: Record<string, number> = {
  Realistic: 5, Investigative: 5, Artistic: 5, Social: 5, Enterprising: 5, Conventional: 5,
  EmotionalIntelligence: 6, Efficiency: 6, Empathy: 6, Engagement: 6, Exploration: 6,
  Logical: 24, Numerical: 24, Mechanical: 24, Verbal: 24, Administrative: 24,
};

const getParamMax = (key: string): number => PARAM_MAX_MAP[key] || 24;

const pct = (score: number, max: number) => Math.round((score / Math.max(max, 0.01)) * 100);

const getTopRIASEC = (scores: DashboardScores) => {
  const riasec: { key: string }[] = [
    { key: "Realistic" },
    { key: "Investigative" },
    { key: "Artistic" },
    { key: "Social" },
    { key: "Enterprising" },
    { key: "Conventional" },
  ];
  return riasec.sort((a, b) => (scores[b.key] || 0) - (scores[a.key] || 0))[0];
};

const getStreamFromRIASEC = (topKey: string) => {
  const map: Record<string, { stream: string; courses: string[] }> = {
    Realistic: { stream: "Science (PCM) / Engineering", courses: ["B.Tech", "B.Arch", "B.Sc"] },
    Investigative: { stream: "Science (PCB) / Engineering", courses: ["B.Tech", "B.Sc", "MBBS"] },
    Artistic: { stream: "Arts / Humanities / Design", courses: ["B.Des", "BFA", "BA"] },
    Social: { stream: "Arts / Commerce / Psychology", courses: ["BA", "BBA", "B.Ed"] },
    Enterprising: { stream: "Commerce / Business / Law", courses: ["BBA", "B.Com", "LLB"] },
    Conventional: { stream: "Commerce / Finance / IT", courses: ["B.Com", "BBA", "BCA"] },
  };
  return map[topKey] || map["Social"];
};

const getCareerMatches = (scores: DashboardScores) => {
  const careers = [
    { name: "Business", color: "#1B3A6B", keys: ["Enterprising", "Social"] as const },
    { name: "Commerce/Finance", color: "#15803D", keys: ["Conventional", "Enterprising"] as const },
    { name: "Law", color: "#7C3AED", keys: ["Enterprising", "Social"] as const },
    { name: "Design", color: "#C2410C", keys: ["Artistic", "Realistic"] as const },
  ];

  return careers
    .map(career => {
      const score = career.keys.reduce((sum, key) => sum + (scores[key] || 0), 0);
      const maxScore = career.keys.reduce((sum, key) => sum + getParamMax(key), 0);
      return { name: career.name, color: career.color, pct: pct(score, maxScore) };
    })
    .sort((a, b) => b.pct - a.pct);
};

const getSubjectReadiness = (scores: DashboardScores) => {
  const subjects = [
    { name: "Accountancy", color: "#F59E0B", keys: ["Conventional", "Numerical"], weights: [1, 1] as number[] },
    { name: "Business Studies", color: "#F59E0B", keys: ["Enterprising", "Social"], weights: [0.8, 0.5] },
    { name: "Economics", color: "#F59E0B", keys: ["Investigative", "Conventional"], weights: [0.8, 0.8] },
    { name: "Mathematics", color: "#F59E0B", keys: ["Logical", "Numerical"], weights: [1, 1] },
  ];

  return subjects.map(subject => {
    const score = subject.keys.reduce((sum, key, i) => sum + (scores[key] || 0) * subject.weights[i], 0);
    const maxPossible = subject.keys.reduce((sum, key, i) => sum + getParamMax(key) * subject.weights[i], 0);
    return { name: subject.name, color: subject.color, pct: pct(score, maxPossible) };
  });
};

const SUBJECT_KEY_MAP: Record<string, { keys: readonly [string, string]; label: string }> = {
  Mathematics:     { keys: ["Logical", "Numerical"] as const, label: "Mathematics" },
  Physics:         { keys: ["Logical", "Mechanical"] as const, label: "Physics" },
  Chemistry:       { keys: ["Investigative", "Logical"] as const, label: "Chemistry" },
  Biology:         { keys: ["Investigative", "Logical"] as const, label: "Biology" },
  "Computer Science": { keys: ["Logical", "Numerical"] as const, label: "Computer Science" },
  Economics:       { keys: ["Investigative", "Conventional"] as const, label: "Economics" },
  Commerce:        { keys: ["Conventional", "Enterprising"] as const, label: "Commerce" },
  Arts:            { keys: ["Artistic", "Social"] as const, label: "Arts" },
};

const DEFAULT_SENIOR_SUBJECTS = [
  { name: "Mathematics", keys: ["Logical", "Numerical"] as const },
  { name: "Physics", keys: ["Logical", "Mechanical"] as const },
  { name: "Chemistry", keys: ["Investigative", "Logical"] as const },
];

const getAcademicFitness = (scores: DashboardScores, selectedSubjects: string[] = []) => {
  const subjects = selectedSubjects.length > 0
    ? selectedSubjects
        .map(name => SUBJECT_KEY_MAP[name])
        .filter(Boolean)
        .map(s => ({ name: s.label, keys: s.keys }))
    : DEFAULT_SENIOR_SUBJECTS;

  return subjects.map(subject => {
    const score = subject.keys.reduce((sum, key) => sum + (scores[key] || 0), 0);
    const maxPossible = subject.keys.reduce((sum, key) => sum + getParamMax(key), 0);
    return { name: subject.name, color: "#1B3A6B", pct: pct(score, maxPossible) };
  });
};

const getCareerPathReadiness = (scores: DashboardScores) => {
  const paths = [
    { name: "Software Engineering", color: "#F59E0B", keys: ["Investigative", "Logical", "Numerical"] as const },
    { name: "Artificial Intelligence", color: "#F59E0B", keys: ["Investigative", "Logical", "Numerical"] as const },
    { name: "Data Science", color: "#F59E0B", keys: ["Investigative", "Conventional", "Numerical"] as const },
    { name: "Mechanical Engineering", color: "#F59E0B", keys: ["Realistic", "Mechanical"] as const },
    { name: "Entrepreneurship", color: "#F59E0B", keys: ["Enterprising", "Social"] as const },
  ];

  return paths
    .map(path => {
      const score = path.keys.reduce((sum, key) => sum + (scores[key] || 0), 0);
      const maxPossible = path.keys.reduce((sum, key) => sum + getParamMax(key), 0);
      return { name: path.name, color: path.color, pct: pct(score, maxPossible) };
    })
    .sort((a, b) => b.pct - a.pct);
};

const getCounselorRecommendations = (scores: DashboardScores, isSchool: boolean) => {
  const topSkills = getTopSkills(scores);
  const weakestSkill = [...topSkills].sort((a, b) => a.pct - b.pct)[0];

  if (isSchool) {
    return [
      `Strengthen ${weakestSkill.label.toLowerCase()} fundamentals`,
      `Build logical thinking`,
      `Begin case-study & aptitude practice`,
      `Explore CUET / business entrance prep`,
    ];
  }

  return [
    `Improve ${weakestSkill.label.toLowerCase()} through structured practice`,
    `Explore and understand the recommended career options`,
    `Explore engineering programs across different colleges`,
    `Try short courses on programming or AI`,
  ];
};

const getTopSkills = (scores: DashboardScores) => {
  const skills = [
    { key: "Logical", label: "Logical" },
    { key: "Numerical", label: "Numerical" },
    { key: "Mechanical", label: "Mechanical" },
    { key: "Verbal", label: "Verbal" },
    { key: "Administrative", label: "Administrative" },
  ];
  return skills
    .map(s => ({ ...s, score: scores[s.key] || 0, pct: pct(scores[s.key] || 0, MAX_SKILL) }))
    .sort((a, b) => b.pct - a.pct);
};

const getOverallScore = (scores: DashboardScores) => {
  let totalScore = 0;
  let maxTotal = 0;
  Object.entries(PARAM_MAX_MAP).forEach(([key, max]) => {
    if (scores[key] !== undefined) {
      totalScore += scores[key];
      maxTotal += max;
    }
  });
  if (maxTotal === 0) return 0;
  return pct(totalScore, maxTotal);
};

const getCareerReadinessScore = (scores: DashboardScores) => {
  const topRIASEC = getTopRIASEC(scores);
  const topSkill = getTopSkills(scores)[0];
  const combined = (scores[topRIASEC.key] || 0) + (topSkill?.score || 0);
  const maxCombined = getParamMax(topRIASEC.key) + (topSkill ? getParamMax(topSkill.key) : 24);
  return pct(combined, maxCombined);
};

export default function CareerDashboard({ userId }: { userId: string }) {
  const [scores, setScores] = useState<DashboardScores | null>(null);
  const [report, setReport] = useState<any>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [subjects, setSubjects] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [scoresMessage, setScoresMessage] = useState<string | null>(null);
  const [userClass, setUserClass] = useState<string | null>(null);
  const [automatedData, setAutomatedData] = useState<any>(null);

  console.log('CareerDashboard rendered with userId:', userId);

  useEffect(() => {
    async function fetchData() {
      try {
        const supabase = createClient();

        const { data: userProfile } = await supabase
          .from('users')
          .select('*')
          .eq('id', userId)
          .maybeSingle();

        setProfile(userProfile || null);
        console.log('CareerDashboard setProfile userId:', userId, 'profile:', userProfile);

        let resolvedEmail = userProfile?.email || null;
        if (!resolvedEmail) {
          const { data: { user } } = await supabase.auth.getUser();
          resolvedEmail = user?.email || null;
        }
        const emailParam = resolvedEmail ? `&email=${encodeURIComponent(resolvedEmail)}` : '';
        const res = await fetch(`/api/admin/user-scores?userId=${encodeURIComponent(userId)}${emailParam}`);
        const json = await res.json();

        if (!res.ok) {
          console.warn('CareerDashboard: scores API error', res.status, json.error);
          setScoresMessage(json.error || 'Unable to load assessment scores.');
          setLoading(false);
          return;
        }

        console.log('CareerDashboard: raw API response scores keys:', json.scores ? Object.keys(json.scores) : 'none', 'sample:', json.scores);
        setScoresMessage(null);

        let normalizedScores = json.scores;
        if (normalizedScores && typeof normalizedScores === 'object') {
          if (typeof normalizedScores.passion === 'object') {
            const flat: Record<string, number> = {};
            const processCategory = (category: any, expectedMax: number) => {
              if (!category || typeof category !== 'object') return;
              Object.entries(category).forEach(([key, val]: [string, any]) => {
                const normalizedKey = key.replace(/\s+/g, '');
                flat[normalizedKey] = ((val?.score ?? 0) / Math.max(val?.max ?? 1, 1)) * expectedMax;
              });
            };
            processCategory(normalizedScores.passion, MAX_RIASEC);
            processCategory(normalizedScores.skills, MAX_SKILL);
            processCategory(normalizedScores.individuality, MAX_INDIVIDUALITY);
            normalizedScores = flat;
          } else if (typeof normalizedScores.Realistic === 'number') {
            const flat: Record<string, number> = {};
            const keyMap: Record<string, string> = {
              Realistic: 'Realistic', Investigative: 'Investigative', Artistic: 'Artistic',
              Social: 'Social', Enterprising: 'Enterprising', Conventional: 'Conventional',
              Logical: 'Logical', Numerical: 'Numerical', Mechanical: 'Mechanical',
              Verbal: 'Verbal', Administrative: 'Administrative',
              EmotionalIntelligence: 'EmotionalIntelligence', Efficiency: 'Efficiency',
              Empathy: 'Empathy', Engagement: 'Engagement', Exploration: 'Exploration',
            };
            Object.entries(normalizedScores).forEach(([k, v]) => {
              const mapped = keyMap[k];
              if (mapped && typeof v === 'number') flat[mapped] = v;
            });
            normalizedScores = flat;
          } else {
            const flat: Record<string, number> = {};
            const walk = (obj: any) => {
              if (!obj || typeof obj !== 'object') return;
              Object.entries(obj).forEach(([k, v]) => {
                if (v && typeof v === 'object' && !(typeof (v as any).score === 'number')) {
                  walk(v);
                } else if (typeof v === 'number') {
                  flat[k.replace(/\s+/g, '')] = v;
                }
              });
            };
            walk(normalizedScores);
            if (Object.keys(flat).length > 0) {
              normalizedScores = flat;
            }
          }
        }

        const hasAnyScore = normalizedScores && Object.values(normalizedScores).some((v: any) => (typeof v === 'number' ? v : 0) > 0);
        if (!hasAnyScore) {
          console.warn('CareerDashboard: no valid scores found for userId', userId, 'raw:', json.scores);
          setScoresMessage('Assessment data was found, but no valid scores could be loaded. Please try retaking the assessment.');
        }

        setScores(normalizedScores);
        setReport(json.report);
        setSubjects((json.subjects || []) as string[]);
        setUserClass(json.userClass || null);

        const rawEducation2 = (json.userClass || profile?.education_level || '').trim();
        const gradeMatch2 = rawEducation2.match(/class\s*(\d+)/i);
        const gradeNum2 = gradeMatch2 ? parseInt(gradeMatch2[1], 10) : null;
        const isGrade910 = gradeNum2 === 9 || gradeNum2 === 10 || /school/i.test(rawEducation2);
        const isGrade1112 = gradeNum2 === 11 || gradeNum2 === 12;

        if (isGrade910 || isGrade1112) {
          try {
            const dashRes = await fetch('/api/dashboard', {
              headers: { Authorization: `Bearer ${(await supabase.auth.getSession()).data.session?.access_token || ''}` }
            });
            if (dashRes.ok) {
              const dashJson = await dashRes.json();
              if (dashJson.status === 'ready' && dashJson.dashboardData) {
                setAutomatedData(dashJson.dashboardData);
              }
            }
          } catch (e) {
            console.warn('CareerDashboard: automated dashboard fetch failed', e);
          }
        }
      } catch (error) {
        console.error('CareerDashboard: fetch error', error);
        setScoresMessage('Something went wrong while loading your dashboard. Please refresh or retake the assessment.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [userId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading your career dashboard...</p>
        </div>
      </div>
    );
  }

  const adminOverrides = report?.adminOverrides || {};
  const kpiOverrides = adminOverrides.kpiOverrides || {};
  const displayScores: DashboardScores = scores || {
    Realistic: 0, Investigative: 0, Artistic: 0, Social: 0, Enterprising: 0, Conventional: 0,
    Logical: 0, Numerical: 0, Mechanical: 0, Verbal: 0, Administrative: 0,
    EmotionalIntelligence: 0, Efficiency: 0, Empathy: 0, Engagement: 0, Exploration: 0
  };

  const rawEducation = (userClass || profile?.education_level || '').trim();
  const gradeMatch = rawEducation.match(/class\s*(\d+)/i);
  const gradeNum = gradeMatch ? parseInt(gradeMatch[1], 10) : null;
  const isSchool = gradeNum === 9 || gradeNum === 10 || /school/i.test(rawEducation);
  const isGrade910 = gradeNum === 9 || gradeNum === 10 || /school/i.test(rawEducation);
  const isGrade1112 = gradeNum === 11 || gradeNum === 12;

  if (profile?.education_level) {
    console.log('CareerDashboard profile education_level:', JSON.stringify(profile.education_level), 'gradeNum:', gradeNum, 'isSchool:', isSchool, 'profile:', profile);
  }

  const getKpiValue = (label: string, fallback: string) => kpiOverrides[label] || fallback;

  const topRIASEC = getTopRIASEC(displayScores);
  const topSkills = getTopSkills(displayScores);
  const stream = getStreamFromRIASEC(topRIASEC.key);

  const computedCareerMatches = getCareerMatches(displayScores);
  const computedAcademicFitness = getAcademicFitness(displayScores, !isSchool ? subjects : []);
  const computedSubjectReadiness = getSubjectReadiness(displayScores);
  const computedCareerPaths = getCareerPathReadiness(displayScores);

  const academicFitnessOverride = adminOverrides.academicFitness as Record<string, number> | undefined;
  const careerPathOverride = adminOverrides.careerPathReadiness as Record<string, number> | undefined;

  const academicFitness = isSchool
    ? computedCareerMatches
    : (academicFitnessOverride
        ? Object.entries(academicFitnessOverride).map(([name, pct]) => ({ name, pct: pct as number, color: "#1B3A6B" }))
        : computedAcademicFitness);

  const careerMatches = isSchool
    ? (academicFitnessOverride
        ? Object.entries(academicFitnessOverride).map(([name, pct]) => ({ name, pct: pct as number, color: "#1B3A6B" }))
        : computedCareerMatches)
    : computedAcademicFitness;

  const subjectReadiness = isSchool
    ? (careerPathOverride
        ? Object.entries(careerPathOverride).map(([name, pct]) => ({ name, pct: pct as number, color: "#F59E0B" }))
        : computedSubjectReadiness)
    : (careerPathOverride
        ? Object.entries(careerPathOverride).map(([name, pct]) => ({ name, pct: pct as number, color: "#F59E0B" }))
        : computedCareerPaths);

  const careerPaths = isSchool ? computedSubjectReadiness : computedCareerPaths;

  const overallScore = getOverallScore(displayScores);
  const careerReadinessScore = getCareerReadinessScore(displayScores);
  const profileStrengthScore = Math.round(overallScore * 0.72);

  const counselorRecs = (adminOverrides.counselorRecommendations as string[] | undefined)?.length
    ? (adminOverrides.counselorRecommendations as string[])
    : (report?.nextSteps || getCounselorRecommendations(displayScores, isSchool));

  return (
    <div className="min-h-screen bg-white py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-[#0f2460] text-white rounded-2xl p-3 sm:p-5 mb-6 shadow-xl">
          <div className="flex justify-between items-center">
            <div className="font-bold text-xs sm:text-sm">MentorMe | Career Intelligence Partner for Schools</div>
          </div>
          <div className="text-center mt-3">
            <h1 className="text-2xl sm:text-3xl font-black mb-1">
              Student Career Dashboard (sample only) – {isSchool ? "Class 9 & 10" : "Class 11 & 12"}
            </h1>
            <p className="text-blue-200 text-sm">
              {isSchool
                ? "Grades 9 & 10 — Career pathway discovery, stream readiness & academic improvement areas"
                : "Grades 11 & 12 — Academic fitness, entrance exam tracking & profile strength"}
            </p>
          </div>
        </div>

        {scoresMessage && (
          <div className="max-w-6xl mx-auto mb-6">
            <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-4 text-sm">
              {scoresMessage}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {isGrade910 ? (
            <>
              <KPICard label="Recommended Stream" value={getKpiValue("Recommended Stream", automatedData?.recommendedStream || report?.academicRoadmap?.recommendedStream || stream.stream)} color="text-[#15803D]" bg="bg-emerald-50" />
              <KPICard label="Subject Readiness" value={getKpiValue("Subject Readiness", automatedData?.subjectReadiness != null ? `${automatedData.subjectReadiness}%` : `${pct(topSkills.reduce((s, sk) => s + sk.score, 0), topSkills.length * MAX_SKILL)}%`)} color="text-[#7C3AED]" bg="bg-purple-50" />
              <KPICard label="Personality & Interest Alignment" value={getKpiValue("Personality & Interest Alignment", automatedData?.personalityInterestAlignment != null ? `${automatedData.personalityInterestAlignment}%` : `${pct(displayScores[topRIASEC.key] || 0, MAX_RIASEC)}%`)} color="text-[#C2410C]" bg="bg-orange-50" />
            </>
          ) : isGrade1112 ? (
            <>
              <KPICard label="Overall Academic Fit" value={getKpiValue("Overall Academic Fit", automatedData?.overallAcademicFit != null ? `${automatedData.overallAcademicFit}%` : `${pct(topSkills.reduce((s, sk) => s + sk.score, 0), topSkills.length * MAX_SKILL)}%`)} color="text-[#1B3A6B]" bg="bg-blue-50" />
              <KPICard label="Profile Strength Score" value={getKpiValue("Profile Strength Score", automatedData?.profileStrengthScore != null ? `${automatedData.profileStrengthScore}/100` : "Not available")} color="text-[#7C3AED]" bg="bg-purple-50" />
              <KPICard label="Career Readiness Score" value={getKpiValue("Career Readiness Score", automatedData?.careerReadinessScore != null ? `${automatedData.careerReadinessScore}%` : "Not available")} color="text-[#15803D]" bg="bg-emerald-50" />
              <KPICard label="Target Course" value={getKpiValue("Target Course", automatedData?.targetCourse || report?.educationPathways?.degrees?.[0] || stream.courses[0])} color="text-[#C2410C]" bg="bg-orange-50" />
            </>
          ) : (
            <>
              <KPICard label="Overall Academic Fit" value={getKpiValue("Overall Academic Fit", `${pct(topSkills.reduce((s, sk) => s + sk.score, 0), topSkills.length * MAX_SKILL)}%`)} color="text-[#1B3A6B]" bg="bg-blue-50" />
              <KPICard label="Profile Strength Score" value={getKpiValue("Profile Strength Score", `${profileStrengthScore}/100`)} color="text-[#7C3AED]" bg="bg-purple-50" />
              <KPICard label="Career Readiness Score" value={getKpiValue("Career Readiness Score", `${careerReadinessScore}%`)} color="text-[#15803D]" bg="bg-emerald-50" />
              <KPICard label="Target Course" value={getKpiValue("Target Course", report?.educationPathways?.degrees?.[0] || stream.courses[0])} color="text-[#C2410C]" bg="bg-orange-50" />
            </>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="lg:col-span-1 h-full">
            <div className="rounded-2xl p-6 border-2 shadow-sm h-full bg-blue-50 border-blue-200">
              <h3 className="text-lg font-black text-slate-800 mb-4">
                {isGrade910 ? "Career Match Index" : isGrade1112 ? "Academic Fitness" : "Academic Fitness"}
              </h3>
              {isGrade910 ? (
                <div className="space-y-4">
                  {automatedData?.careerMatchIndex?.length ? (
                    automatedData.careerMatchIndex.map((career: any, i: number) => (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-slate-600">{career.career}</span>
                          <span className="text-sm font-bold" style={{ color: "#15803D" }}>{career.careerMatch != null ? career.careerMatch : 0}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{ width: `${career.careerMatch != null ? career.careerMatch : 0}%`, background: "#15803D" }}
                          ></div>
                        </div>
                      </div>
                    ))
                  ) : (
                    careerMatches.map((career, i) => (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-slate-600">{career.name}</span>
                          <span className="text-sm font-bold" style={{ color: career.color }}>{career.pct}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{ width: `${career.pct}%`, background: career.color }}
                          ></div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : isGrade1112 ? (
                <div className="space-y-4">
                  {automatedData?.academicFitness?.length ? (
                    automatedData.academicFitness.map((subject: any, i: number) => (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-slate-600">{subject.subject}</span>
                          <span className="text-sm font-bold text-[#1B3A6B]">{subject.score != null ? subject.score : 0}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700 bg-[#1B3A6B]"
                            style={{ width: `${subject.score != null ? subject.score : 0}%` }}
                          ></div>
                        </div>
                      </div>
                    ))
                  ) : (
                    academicFitness.map((subject, i) => (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-slate-600">{subject.name}</span>
                          <span className="text-sm font-bold text-[#1B3A6B]">{subject.pct}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700 bg-[#1B3A6B]"
                            style={{ width: `${subject.pct}%` }}
                          ></div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {academicFitness.map((subject, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-slate-600">{subject.name}</span>
                        <span className="text-sm font-bold text-[#1B3A6B]">{subject.pct}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700 bg-[#1B3A6B]"
                          style={{ width: `${subject.pct}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1 h-full">
            <div className={`rounded-2xl p-6 border-2 shadow-sm h-full bg-orange-50 border-orange-200`}>
              <h3 className="text-lg font-black text-slate-800 mb-4">
                {isGrade910 ? "Subject Readiness" : isGrade1112 ? "Career Path Readiness" : "Career Path Readiness"}
              </h3>
              {isGrade910 ? (
                <div className="space-y-4">
                  {automatedData?.subjectStrengths?.length ? (
                    [...automatedData.subjectStrengths, ...(automatedData.developmentSubjects || [])].map((subject: any, i: number) => (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-slate-600">{subject.subject}</span>
                          <span className="text-sm font-bold text-[#F59E0B]">{subject.score}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700 bg-[#F59E0B]"
                            style={{ width: `${subject.score}%` }}
                          ></div>
                        </div>
                      </div>
                    ))
                  ) : (
                    subjectReadiness.map((subject, i) => (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-slate-600">{subject.name}</span>
                          <span className="text-sm font-bold text-[#F59E0B]">{subject.pct}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700 bg-[#F59E0B]"
                            style={{ width: `${subject.pct}%` }}
                          ></div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : isGrade1112 ? (
                <div className="space-y-4">
                  {automatedData?.careerPathReadiness?.length ? (
                    automatedData.careerPathReadiness.map((path: any, i: number) => (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-slate-600">{path.career}</span>
                          <span className="text-sm font-bold text-[#F59E0B]">{path.score != null ? path.score : 0}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700 bg-[#F59E0B]"
                            style={{ width: `${path.score != null ? path.score : 0}%` }}
                          ></div>
                        </div>
                      </div>
                    ))
                  ) : (
                    careerPaths.map((path, i) => (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-slate-600">{path.name}</span>
                          <span className="text-sm font-bold text-[#F59E0B]">{path.pct}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700 bg-[#F59E0B]"
                            style={{ width: `${path.pct}%` }}
                          ></div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {careerPaths.map((path, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-slate-600">{path.name}</span>
                        <span className="text-sm font-bold text-[#F59E0B]">{path.pct}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700 bg-[#F59E0B]"
                          style={{ width: `${path.pct}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {isGrade910 && (
                <div className="mt-4 pt-4 border-t border-orange-200">
                  <button className="w-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold py-2 px-4 rounded-xl hover:bg-emerald-100 transition">
                    Recommended Stream: {automatedData?.recommendedStream || report?.academicRoadmap?.recommendedStream || stream.stream}
                  </button>
                </div>
              )}
              {isGrade1112 && (
                <div className="mt-4 pt-4 border-t border-orange-200">
                  <button className="w-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold py-2 px-4 rounded-xl hover:bg-emerald-100 transition">
                    Target Course: {automatedData?.targetCourse || report?.educationPathways?.degrees?.[0] || stream.courses[0]}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1 h-full">
            <div className="bg-emerald-50 rounded-2xl p-6 border-2 border-emerald-200 shadow-sm h-full">
              <h3 className="text-lg font-black text-emerald-800 mb-4">
                {isGrade910 ? "Counselor Recommendation" : isGrade1112 ? "Counselor Recommendations" : "Counselor Recommendations"}
              </h3>
              <p className="text-sm text-emerald-700 mb-4">
                {isGrade910
                  ? `Strong suitability for ${automatedData?.recommendedStream || report?.academicRoadmap?.recommendedStream || stream.stream} pathways based on current performance.`
                  : isGrade1112
                    ? `Strong suitability for ${automatedData?.targetCourse || stream.courses[0]} and related career pathways based on current performance.`
                    : `Strong suitability for ${stream.courses[0]} and related career pathways based on current performance.`}
              </p>
              <div className="space-y-3">
                {(automatedData?.counselorRecommendations?.length ? automatedData.counselorRecommendations : (counselorRecs || [])).map((rec: string, i: number) => (
                  <div key={i} className="flex items-start gap-3">
                    <ChevronRight size={16} className="text-emerald-600 mt-0.5 shrink-0" />
                    <p className="text-sm text-emerald-800 font-medium">{rec}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-slate-400">
          <span>www.mentormeright.com</span>
          <span className="mx-2">|</span>
          <span>admin@mentormeright.in</span>
          <span className="mx-2">|</span>
          <span>+91-8188824440, +91-8188824440</span>
        </div>
      </div>
    </div>
  );
}

function KPICard({ label, value, color, bg }: { label: string; value: string; color: string; bg?: string }) {
  return (
    <div className={`rounded-2xl p-4 sm:p-6 border-2 shadow-sm ${bg || 'bg-white'} border-slate-300`}>
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">{label}</p>
      <p className={`text-xl sm:text-2xl font-black ${color}`}>{value}</p>
    </div>
  );
}
