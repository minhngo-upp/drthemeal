// lib/mock-data.ts

export type CaseStatus = "upcoming" | "consulted" | "follow_up_needed" | "follow_up_done" | "revisit_due" | "closed";
export type FollowUpStatus = "pending" | "contacted" | "needs_attention" | "completed";
export type BiochemLevel = "normal" | "borderline" | "abnormal" | "no_data";
export type ClinicalCondition = "normal" | "mild" | "moderate" | "severe";

export interface Doctor {
  id: string; fullName: string; email: string; specialization: string; clinicName: string; avatarUrl?: string;
}

export interface Patient {
  id: string; fullName: string; age: number; gender: "male" | "female"; phone: string;
  healthGoal: string; avatarUrl?: string;
  anthropometrics: {
    height: number; weight: number; bmi: number;
    waistCircumference?: number; hipCircumference?: number; waistHipRatio?: number;
    history: { date: string; weight: number; waist?: number; hip?: number; bmi: number }[];
  };
  biochemistry: {
    lastTestDate: string;
    glucose: { value: number; unit: string; level: BiochemLevel };
    hba1c: { value: number; unit: string; level: BiochemLevel };
    insulin?: { value: number; unit: string; level: BiochemLevel };
    ast: { value: number; unit: string; level: BiochemLevel };
    alt: { value: number; unit: string; level: BiochemLevel };
    ggt?: { value: number; unit: string; level: BiochemLevel };
    cholesterol: { value: number; unit: string; level: BiochemLevel };
    ldl: { value: number; unit: string; level: BiochemLevel };
    hdl: { value: number; unit: string; level: BiochemLevel };
    triglycerides: { value: number; unit: string; level: BiochemLevel };
    creatinine: { value: number; unit: string; level: BiochemLevel };
    bun?: { value: number; unit: string; level: BiochemLevel };
    egfr?: { value: number; unit: string; level: BiochemLevel };
    iron?: { value: number; unit: string; level: BiochemLevel };
    ferritin?: { value: number; unit: string; level: BiochemLevel };
    vitaminD: { value: number; unit: string; level: BiochemLevel };
    vitaminB12?: { value: number; unit: string; level: BiochemLevel };
    testHistory: { date: string; type: string; summary: string }[];
  };
  clinicalSigns: {
    assessmentDate: string;
    hair: { condition: ClinicalCondition; description: string; suspectedDeficiencies: string[] };
    skin: { condition: ClinicalCondition; description: string; suspectedDeficiencies: string[] };
    nails: { condition: ClinicalCondition; description: string; suspectedDeficiencies: string[] };
    eyes: { condition: ClinicalCondition; description: string; suspectedDeficiencies: string[] };
    mouth: { condition: ClinicalCondition; description: string; suspectedDeficiencies: string[] };
    musculoskeletal: { condition: ClinicalCondition; description: string; suspectedDeficiencies: string[] };
    bodyComposition: {
      classification: string; edema: "none"|"mild"|"moderate"|"severe";
      muscleLoss: "none"|"mild"|"moderate"|"severe"; notes: string;
    };
    summaryIssues: string[];
  };
  dietaryIntake: {
    nutritionLogs: {
      date: string; totalCalories: number; protein: number; fat: number; carb: number;
      meals: { type: string; name: string; calories: number }[];
    }[];
    currentRatio: { protein: number; fat: number; carb: number };
    recommendedRatio: { protein: number; fat: number; carb: number };
    complianceRate: number;
    medications: { name: string; dosage: string; frequency: string; notes: string }[];
    supplements: { name: string; dosage: string; frequency: string; notes: string }[];
    mealPlanHistory: { date: string; name: string; id: string }[];
  };
}

export interface ScheduleSettings {
  workStartTime: string; workEndTime: string; slotDuration: number;
  breakStart: string; breakEnd: string; workDays: number[];
}

export interface TimeSlot {
  id: string; date: string; startTime: string; endTime: string; isBooked: boolean;
  caseId?: string; patient?: { id: string; fullName: string };
  appointmentType?: "first_visit" | "revisit"; note?: string;
}

export interface Case {
  id: string; patient: Patient; appointmentDate: string;
  appointmentType: "first_visit" | "revisit"; status: CaseStatus;
  followUpDueDate?: string; followUpStatus?: FollowUpStatus; followUpNote?: string;
  revisitDueDate?: string;
  note?: { chiefComplaint: string; currentCondition: string; assessment: string;
    mainIssues: string; instructions: string; isDraft: boolean; createdAt: string };
  carePlan?: {
    medications: { name: string; dosage: string; frequency: string }[];
    mealPlan: { dailyCalorieTarget: number; dailyProteinTarget: number;
      dailyFatTarget: number; dailyCarbTarget: number;
      meals: { mealType: string; name: string; calories: number }[] };
    exercisePlan: { name: string; frequency: string; duration: string }[];
    syncedToApp: boolean;
  };
}

export interface Conversation {
  id: string; patient: { id: string; fullName: string; avatarUrl?: string };
  lastMessage: string; lastMessageAt: string; unreadCount: number;
}

export interface ChatMessage {
  id: string; senderId: string; senderRole: "doctor"|"patient"; content: string; createdAt: string;
}

export const statusConfig = {
  upcoming:          { label: "Sắp khám",  bg: "bg-yellow-100", text: "text-yellow-800" },
  consulted:         { label: "Đã khám",   bg: "bg-blue-100",   text: "text-blue-800" },
  follow_up_needed:  { label: "Cần F/U",   bg: "bg-orange-100", text: "text-orange-800" },
  follow_up_done:    { label: "Đã F/U",    bg: "bg-green-100",  text: "text-green-800" },
  revisit_due:       { label: "Tái khám",  bg: "bg-purple-100", text: "text-purple-800" },
  closed:            { label: "Hoàn tất",  bg: "bg-gray-100",   text: "text-gray-600" },
};

export const biochemLevelConfig = {
  normal:     { label: "BT",         bg: "bg-green-50",  border: "border-green-200",  text: "text-green-700" },
  borderline: { label: "Cận biên",   bg: "bg-yellow-50", border: "border-yellow-200", text: "text-yellow-700" },
  abnormal:   { label: "Bất thường", bg: "bg-red-50",    border: "border-red-200",    text: "text-red-700" },
  no_data:    { label: "Chưa có",    bg: "bg-gray-50",   border: "border-gray-200",   text: "text-gray-400" },
};

// --- DATA ---

export const mockDoctor: Doctor = {
  id: "d1",
  fullName: "BS. Nguyễn Minh Trí",
  email: "dr.tri@themeal.vn",
  specialization: "Chuyên gia Dinh dưỡng Lâm sàng",
  clinicName: "Phòng khám TheMeal Doctor",
  avatarUrl: "https://i.pravatar.cc/150?u=d1"
}

// Ensure 30 days of nutrition logs
const generateNutritionLogs = () => {
  const logs = [];
  const today = new Date("2026-03-26T00:00:00Z");
  for (let i = 0; i < 30; i++) {
    const d = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
    const dateStr = d.toISOString().split("T")[0];
    const isGoodDay = Math.random() > 0.3;
    const totalCalories = isGoodDay ? 1800 + Math.floor(Math.random() * 200) : 2100 + Math.floor(Math.random() * 400);
    logs.push({
      date: dateStr,
      totalCalories,
      protein: Math.floor(totalCalories * 0.20 / 4),
      fat: Math.floor(totalCalories * 0.25 / 9),
      carb: Math.floor(totalCalories * 0.55 / 4),
      meals: [
        { type: "Sáng", name: "Phở gà", calories: Math.floor(totalCalories * 0.25) },
        { type: "Trưa", name: "Cơm sườn", calories: Math.floor(totalCalories * 0.35) },
        { type: "Tối", name: "Salad cá hồi", calories: Math.floor(totalCalories * 0.25) },
        { type: "Phụ", name: "Sữa chua hạt", calories: Math.floor(totalCalories * 0.15) }
      ]
    });
  }
  return logs;
}

export const mockPatients: Patient[] = [
  {
    id: "p1",
    fullName: "Trần Văn An",
    age: 32,
    gender: "male",
    phone: "0912345678",
    healthGoal: "Giảm cân",
    avatarUrl: "https://i.pravatar.cc/150?u=p1",
    anthropometrics: {
      height: 170, weight: 85, bmi: 29.4, waistCircumference: 92, hipCircumference: 98, waistHipRatio: 0.94,
      history: [
        { date: "2026-02-26", weight: 87, waist: 95, hip: 100, bmi: 30.1 },
        { date: "2026-03-26", weight: 85, waist: 92, hip: 98, bmi: 29.4 }
      ]
    },
    biochemistry: {
      lastTestDate: "2026-03-20",
      glucose: { value: 6.2, unit: "mmol/L", level: "borderline" },
      hba1c: { value: 6.1, unit: "%", level: "borderline" },
      ast: { value: 25, unit: "U/L", level: "normal" },
      alt: { value: 30, unit: "U/L", level: "normal" },
      cholesterol: { value: 6.5, unit: "mmol/L", level: "abnormal" },
      ldl: { value: 4.2, unit: "mmol/L", level: "abnormal" },
      hdl: { value: 0.9, unit: "mmol/L", level: "abnormal" },
      triglycerides: { value: 2.1, unit: "mmol/L", level: "borderline" },
      creatinine: { value: 80, unit: "µmol/L", level: "normal" },
      vitaminD: { value: 50, unit: "nmol/L", level: "borderline" },
      testHistory: []
    },
    clinicalSigns: {
      assessmentDate: "2026-03-26",
      hair: { condition: "mild", description: "Tóc khô, dễ rụng", suspectedDeficiencies: ["Thiếu Protein", "Thiếu Sắt"] },
      skin: { condition: "normal", description: "Bình thường", suspectedDeficiencies: [] },
      nails: { condition: "normal", description: "Bình thường", suspectedDeficiencies: [] },
      eyes: { condition: "normal", description: "Bình thường", suspectedDeficiencies: [] },
      mouth: { condition: "normal", description: "Bình thường", suspectedDeficiencies: [] },
      musculoskeletal: { condition: "normal", description: "Đau mỏi cơ khi vận động", suspectedDeficiencies: ["Thiếu Canxi"] },
      bodyComposition: { classification: "Thừa cân độ I", edema: "none", muscleLoss: "none", notes: "Tích mỡ chủ yếu vùng bụng" },
      summaryIssues: ["Thiếu Protein", "Thiếu Sắt"]
    },
    dietaryIntake: {
      nutritionLogs: generateNutritionLogs(),
      currentRatio: { protein: 16, fat: 30, carb: 54 },
      recommendedRatio: { protein: 20, fat: 25, carb: 55 },
      complianceRate: 68,
      medications: [{ name: "Omega-3", dosage: "1000mg", frequency: "1 viên/ngày", notes: "" }],
      supplements: [],
      mealPlanHistory: []
    }
  },
  {
    id: "p2",
    fullName: "Lê Thị Dung",
    age: 45,
    gender: "female",
    phone: "0987654321",
    healthGoal: "Kiểm soát tiểu đường",
    avatarUrl: "https://i.pravatar.cc/150?u=p2",
    anthropometrics: {
       height: 155, weight: 62, bmi: 25.8, waistCircumference: 85, hipCircumference: 95, waistHipRatio: 0.89, history: []
    },
    biochemistry: {
      lastTestDate: "2026-03-10",
      glucose: { value: 8.5, unit: "mmol/L", level: "abnormal" },
      hba1c: { value: 7.2, unit: "%", level: "abnormal" },
      ast: { value: 20, unit: "U/L", level: "normal" },
      alt: { value: 22, unit: "U/L", level: "normal" },
      cholesterol: { value: 5.2, unit: "mmol/L", level: "normal" },
      ldl: { value: 3.0, unit: "mmol/L", level: "borderline" },
      hdl: { value: 1.2, unit: "mmol/L", level: "normal" },
      triglycerides: { value: 1.5, unit: "mmol/L", level: "normal" },
      creatinine: { value: 75, unit: "µmol/L", level: "normal" },
      vitaminD: { value: 60, unit: "nmol/L", level: "normal" },
      testHistory: []
    },
    clinicalSigns: {
      assessmentDate: "2026-03-24",
      hair: { condition: "normal", description: "BT", suspectedDeficiencies: [] },
      skin: { condition: "mild", description: "Khô da", suspectedDeficiencies: ["Vitamin E"] },
      nails: { condition: "normal", description: "BT", suspectedDeficiencies: [] },
      eyes: { condition: "normal", description: "Nhìn mờ", suspectedDeficiencies: [] },
      mouth: { condition: "normal", description: "BT", suspectedDeficiencies: [] },
      musculoskeletal: { condition: "normal", description: "BT", suspectedDeficiencies: [] },
      bodyComposition: { classification: "BT", edema: "mild", muscleLoss: "none", notes: "" },
      summaryIssues: ["Vitamin E"]
    },
    dietaryIntake: {
      nutritionLogs: generateNutritionLogs(),
      currentRatio: { protein: 20, fat: 30, carb: 50 },
      recommendedRatio: { protein: 20, fat: 25, carb: 55 },
      complianceRate: 50, medications: [], supplements: [], mealPlanHistory: []
    }
  },
  {
    id: "p3",
    fullName: "Nguyễn Thị Bình",
    age: 28,
    gender: "female",
    phone: "0900111222",
    healthGoal: "Tăng cân",
    avatarUrl: "https://i.pravatar.cc/150?u=p3",
    anthropometrics: {
      height: 162, weight: 45, bmi: 17.1, history: []
    },
    biochemistry: {
      lastTestDate: "2026-02-15",
      glucose: { value: 4.5, unit: "mmol/L", level: "normal" },
      hba1c: { value: 5.0, unit: "%", level: "normal" },
      ast: { value: 18, unit: "U/L", level: "normal" },
      alt: { value: 20, unit: "U/L", level: "normal" },
      cholesterol: { value: 3.5, unit: "mmol/L", level: "normal" },
      ldl: { value: 2.0, unit: "mmol/L", level: "normal" },
      hdl: { value: 1.5, unit: "mmol/L", level: "normal" },
      triglycerides: { value: 0.8, unit: "mmol/L", level: "normal" },
      creatinine: { value: 60, unit: "µmol/L", level: "normal" },
      vitaminD: { value: 30, unit: "nmol/L", level: "abnormal" },
      testHistory: []
    },
    clinicalSigns: {
      assessmentDate: "2026-02-15",
      hair: { condition: "normal", description: "", suspectedDeficiencies: [] },
      skin: { condition: "normal", description: "Xanh xao", suspectedDeficiencies: ["Sắt"] },
      nails: { condition: "normal", description: "", suspectedDeficiencies: [] },
      eyes: { condition: "normal", description: "", suspectedDeficiencies: [] },
      mouth: { condition: "normal", description: "", suspectedDeficiencies: [] },
      musculoskeletal: { condition: "normal", description: "", suspectedDeficiencies: [] },
      bodyComposition: { classification: "Thiếu cân", edema: "none", muscleLoss: "mild", notes: "" },
      summaryIssues: ["Sắt"]
    },
    dietaryIntake: {
      nutritionLogs: generateNutritionLogs(),
      currentRatio: { protein: 15, fat: 20, carb: 65 },
      recommendedRatio: { protein: 25, fat: 25, carb: 50 },
      complianceRate: 40, medications: [], supplements: [], mealPlanHistory: []
    }
  },
  {
    id: "p4",
    fullName: "Hoàng Văn Em",
    age: 50,
    gender: "male",
    phone: "0966777888",
    healthGoal: "Tim mạch",
    avatarUrl: "https://i.pravatar.cc/150?u=p4",
    anthropometrics: { height: 168, weight: 70, bmi: 24.8, history: [] },
    biochemistry: {
      lastTestDate: "2026-03-01",
      glucose: { value: 5.5, unit: "mmol/L", level: "normal" },
      hba1c: { value: 5.8, unit: "%", level: "normal" },
      ast: { value: 45, unit: "U/L", level: "borderline" },
      alt: { value: 50, unit: "U/L", level: "borderline" },
      cholesterol: { value: 7.0, unit: "mmol/L", level: "abnormal" },
      ldl: { value: 5.0, unit: "mmol/L", level: "abnormal" },
      hdl: { value: 1.0, unit: "mmol/L", level: "borderline" },
      triglycerides: { value: 2.5, unit: "mmol/L", level: "abnormal" },
      creatinine: { value: 90, unit: "µmol/L", level: "normal" },
      vitaminD: { value: 55, unit: "nmol/L", level: "borderline" },
      testHistory: []
    },
    clinicalSigns: {
      assessmentDate: "2026-03-01",
      hair: { condition: "normal", description: "", suspectedDeficiencies: [] },
      skin: { condition: "normal", description: "", suspectedDeficiencies: [] },
      nails: { condition: "normal", description: "", suspectedDeficiencies: [] },
      eyes: { condition: "normal", description: "", suspectedDeficiencies: [] },
      mouth: { condition: "normal", description: "", suspectedDeficiencies: [] },
      musculoskeletal: { condition: "normal", description: "", suspectedDeficiencies: [] },
      bodyComposition: { classification: "BT", edema: "none", muscleLoss: "none", notes: "" },
      summaryIssues: []
    },
    dietaryIntake: {
      nutritionLogs: generateNutritionLogs(),
      currentRatio: { protein: 20, fat: 40, carb: 40 },
      recommendedRatio: { protein: 20, fat: 25, carb: 55 },
      complianceRate: 60, medications: [], supplements: [], mealPlanHistory: []
    }
  },
  {
    id: "p5",
    fullName: "Phạm Đức Cường",
    age: 25,
    gender: "male",
    phone: "0933444555",
    healthGoal: "Tăng cơ",
    avatarUrl: "https://i.pravatar.cc/150?u=p5",
    anthropometrics: { height: 175, weight: 75, bmi: 24.5, history: [] },
    biochemistry: {
      lastTestDate: "2026-03-22",
      glucose: { value: 5.0, unit: "mmol/L", level: "normal" },
      hba1c: { value: 5.2, unit: "%", level: "normal" },
      ast: { value: 25, unit: "U/L", level: "normal" },
      alt: { value: 20, unit: "U/L", level: "normal" },
      cholesterol: { value: 4.5, unit: "mmol/L", level: "normal" },
      ldl: { value: 2.5, unit: "mmol/L", level: "normal" },
      hdl: { value: 1.5, unit: "mmol/L", level: "normal" },
      triglycerides: { value: 1.0, unit: "mmol/L", level: "normal" },
      creatinine: { value: 85, unit: "µmol/L", level: "normal" },
      vitaminD: { value: 70, unit: "nmol/L", level: "normal" },
      testHistory: []
    },
    clinicalSigns: {
      assessmentDate: "2026-03-22",
      hair: { condition: "normal", description: "", suspectedDeficiencies: [] },
      skin: { condition: "normal", description: "", suspectedDeficiencies: [] },
      nails: { condition: "normal", description: "", suspectedDeficiencies: [] },
      eyes: { condition: "normal", description: "", suspectedDeficiencies: [] },
      mouth: { condition: "normal", description: "", suspectedDeficiencies: [] },
      musculoskeletal: { condition: "normal", description: "Cơ bắp phát triển", suspectedDeficiencies: [] },
      bodyComposition: { classification: "Khỏe mạnh", edema: "none", muscleLoss: "none", notes: "" },
      summaryIssues: []
    },
    dietaryIntake: {
      nutritionLogs: generateNutritionLogs(),
      currentRatio: { protein: 30, fat: 20, carb: 50 },
      recommendedRatio: { protein: 25, fat: 25, carb: 50 },
      complianceRate: 90, medications: [], supplements: [], mealPlanHistory: []
    }
  }
];

export const mockCases: Case[] = [
  {
    id: "c1",
    patient: mockPatients[0],
    appointmentDate: "2026-03-26T09:00:00Z",
    appointmentType: "first_visit",
    status: "upcoming",
    carePlan: {
      medications: [{ name: "Omega-3", dosage: "1000mg", frequency: "1 l\u1ea7n/ng\u00e0y" }],
      mealPlan: { dailyCalorieTarget: 1800, dailyProteinTarget: 90, dailyFatTarget: 55, dailyCarbTarget: 200, meals: [
        { mealType: "S\u00e1ng", name: "Ph\u1edf g\u00e0", calories: 350 },
        { mealType: "Tr\u01b0a", name: "C\u01a1m g\u1ea1o l\u1ee9t + c\u00e1", calories: 500 },
        { mealType: "T\u1ed1i", name: "Salad \u1ee9c g\u00e0", calories: 400 },
        { mealType: "Ph\u1ee5", name: "Tr\u00e1i c\u00e2y + s\u1eefa chua", calories: 200 }
      ]},
      exercisePlan: [{ name: "\u0110i b\u1ed9", frequency: "5 l\u1ea7n/tu\u1ea7n", duration: "30 ph\u00fat" }],
      syncedToApp: false
    }
  },
  {
    id: "c2",
    patient: mockPatients[2], // Bình
    appointmentDate: "2026-03-26T10:30:00Z",
    appointmentType: "revisit",
    status: "upcoming"
  },
  {
    id: "c3",
    patient: mockPatients[4], // Cường
    appointmentDate: "2026-03-26T14:00:00Z",
    appointmentType: "first_visit",
    status: "upcoming"
  },
  {
    id: "c4",
    patient: mockPatients[1], // Dung
    appointmentDate: "2026-03-24T09:00:00Z",
    appointmentType: "revisit",
    status: "follow_up_needed",
    followUpDueDate: "2026-03-25",
    followUpStatus: "needs_attention",
    followUpNote: "F/U quá hạn 1 ngày, chưa liên hệ được"
  },
  {
    id: "c5",
    patient: mockPatients[3], // Em
    appointmentDate: "2026-03-20T14:00:00Z",
    appointmentType: "first_visit",
    status: "follow_up_done",
    followUpDueDate: "2026-03-23",
    followUpStatus: "completed",
    followUpNote: "Đã LH, bệnh nhân tuân thủ tốt"
  },
  {
    id: "c6",
    patient: Object.assign({}, mockPatients[0], { fullName: "Trần Văn An (cũ)" }), 
    appointmentDate: "2026-02-20T09:00:00Z",
    appointmentType: "first_visit",
    status: "revisit_due",
    revisitDueDate: "2026-03-20"
  },
  {
    id: "c7",
    patient: mockPatients[2],
    appointmentDate: "2026-01-15T15:00:00Z",
    appointmentType: "revisit",
    status: "closed"
  },
  {
    id: "c8",
    patient: mockPatients[1],
    appointmentDate: "2026-02-10T10:00:00Z",
    appointmentType: "revisit",
    status: "closed"
  }
];

export const mockConversations: Conversation[] = [
  { id: "msg1", patient: { id: "p1", fullName: "Trần Văn An", avatarUrl: "https://i.pravatar.cc/150?u=p1" }, lastMessage: "Bác sĩ ơi, phần thực đơn này em đổi lợn sang bò được không?", lastMessageAt: "2026-03-26T08:15:00Z", unreadCount: 1 },
  { id: "msg2", patient: { id: "p2", fullName: "Lê Thị Dung", avatarUrl: "https://i.pravatar.cc/150?u=p2" }, lastMessage: "Hôm nay em nhỡ ăn bánh ngọt...", lastMessageAt: "2026-03-25T20:30:00Z", unreadCount: 2 },
  { id: "msg3", patient: { id: "p3", fullName: "Nguyễn Thị Bình", avatarUrl: "https://i.pravatar.cc/150?u=p3" }, lastMessage: "Cảm ơn bác sĩ nhiều ạ", lastMessageAt: "2026-03-24T14:00:00Z", unreadCount: 0 },
  { id: "msg4", patient: { id: "p4", fullName: "Hoàng Văn Em", avatarUrl: "https://i.pravatar.cc/150?u=p4" }, lastMessage: "Anh đã uống thuốc đều đặn 3 ngày rồi.", lastMessageAt: "2026-03-23T09:15:00Z", unreadCount: 0 }
];

export const mockTimeSlots: TimeSlot[] = [
  // 26/03/2026
  { id: "ts1", date: "2026-03-26", startTime: "08:00", endTime: "08:30", isBooked: false },
  { id: "ts2", date: "2026-03-26", startTime: "08:30", endTime: "09:00", isBooked: false },
  { id: "ts3", date: "2026-03-26", startTime: "09:00", endTime: "09:30", isBooked: true, caseId: "c1", patient: { id: "p1", fullName: "Trần Văn An" }, appointmentType: "first_visit" },
  { id: "ts4", date: "2026-03-26", startTime: "09:30", endTime: "10:00", isBooked: false },
  { id: "ts5", date: "2026-03-26", startTime: "10:30", endTime: "11:00", isBooked: true, caseId: "c2", patient: { id: "p3", fullName: "Nguyễn Thị Bình" }, appointmentType: "revisit" },
  { id: "ts6", date: "2026-03-26", startTime: "14:00", endTime: "14:30", isBooked: true, caseId: "c3", patient: { id: "p5", fullName: "Phạm Đức Cường" }, appointmentType: "first_visit" },
  
  // 27/03/2026
  { id: "ts7", date: "2026-03-27", startTime: "08:00", endTime: "08:30", isBooked: false },
  { id: "ts8", date: "2026-03-27", startTime: "09:00", endTime: "09:30", isBooked: true, patient: { id: "p2", fullName: "Lê Thị Dung" }, appointmentType: "revisit" },
  { id: "ts9", date: "2026-03-27", startTime: "10:00", endTime: "10:30", isBooked: true, patient: { id: "p4", fullName: "Hoàng Văn Em" }, appointmentType: "first_visit" }
];
