import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User, ElectronicComponent, Course, CodingChallenge, RoboticsProject, Achievement, AIChatMessage } from '../../src/types/index.js';
import { SEED_COMPONENTS, SEED_COURSES, SEED_CHALLENGES, SEED_PROJECTS, SEED_ACHIEVEMENTS } from './seedData.js';
import { SUPPLEMENTAL_ROBOTICS_COURSES } from './roboticsCourses.js';
import { UserModel } from '../models/User.js';
import { ProjectModel } from '../models/Project.js';
import { ConversationModel } from '../models/Conversation.js';

interface InMemoryStore {
  users: Map<string, User & { passwordHash: string }>;
  components: Map<string, ElectronicComponent>;
  courses: Map<string, Course>;
  challenges: Map<string, CodingChallenge>;
  projects: Map<string, RoboticsProject>;
  achievements: Map<string, Achievement>;
  conversations: Map<string, { id: string; userId: string; title: string; messages: AIChatMessage[]; updatedAt: string }>;
}

const store: InMemoryStore = {
  users: new Map(),
  components: new Map(),
  courses: new Map(),
  challenges: new Map(),
  projects: new Map(),
  achievements: new Map(),
  conversations: new Map()
};

// Seed initial in-memory data
for (const comp of SEED_COMPONENTS) store.components.set(comp.id, comp);
for (const course of [...SEED_COURSES, ...SUPPLEMENTAL_ROBOTICS_COURSES]) store.courses.set(course.id, course);
for (const chal of SEED_CHALLENGES) store.challenges.set(chal.id, chal);
for (const proj of SEED_PROJECTS) store.projects.set(proj.id, proj);
for (const ach of SEED_ACHIEVEMENTS) store.achievements.set(ach.id, ach);

// Optional demo user for local testing when DEMO_MODE=true
if (process.env.DEMO_MODE === 'true') {
  const demoPasswordHash = bcrypt.hashSync('maker123', 10);
  const demoUser: User & { passwordHash: string } = {
    id: 'user-demo-1',
    fullName: 'Alex River',
    username: 'maker_alex',
    email: 'maker@roblearn.ai',
    role: 'user',
    experienceLevel: 'Beginner',
    preferredLanguage: 'en',
    preferredProgrammingLanguage: 'cpp',
    xp: 350,
    level: 2,
    streak: 5,
    lastActiveDate: new Date().toISOString(),
    completedLessons: ['l1-variables'],
    completedChallenges: ['ch-1-led-on'],
    completedProjects: [],
    learnedComponents: ['arduino-uno', 'led', 'resistor'],
    achievements: ['first-program'],
    createdAt: new Date().toISOString(),
    passwordHash: demoPasswordHash
  };
  store.users.set(demoUser.id, demoUser);
}

let isMongoConnected = false;

export async function initDatabase() {
  const mongoUri = process.env.MONGODB_URI;
  if (mongoUri && mongoUri.trim().length > 0) {
    try {
      console.log('Connecting to MongoDB cluster at:', mongoUri.split('@').pop());
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
      isMongoConnected = true;
      console.log('MongoDB connected successfully!');
    } catch (err: any) {
      console.warn('MongoDB connection failed, falling back to in-memory data store:', err.message);
      isMongoConnected = false;
    }
  } else {
    console.log('No MONGODB_URI provided. Running with high-performance local data store.');
  }
}

function formatUserDoc(doc: any): User & { passwordHash: string } {
  const obj = doc.toObject ? doc.toObject() : doc;
  const { _id, __v, ...rest } = obj;
  return {
    ...rest,
    id: _id ? _id.toString() : obj.id
  };
}

function formatProjectDoc(doc: any): RoboticsProject {
  const obj = doc.toObject ? doc.toObject() : doc;
  const { _id, __v, ...rest } = obj;
  return {
    ...rest,
    id: _id ? _id.toString() : obj.id
  };
}

function formatConversationDoc(doc: any) {
  const obj = doc.toObject ? doc.toObject() : doc;
  const { _id, __v, ...rest } = obj;
  return {
    ...rest,
    id: _id ? _id.toString() : obj.id
  };
}

export const dbService = {
  // User operations
  async findUserByEmail(email: string): Promise<(User & { passwordHash: string }) | null> {
    const normalized = email.toLowerCase().trim();
    if (isMongoConnected) {
      const doc = await (UserModel as any).findOne({ email: normalized }).exec();
      if (doc) return formatUserDoc(doc);
    }
    for (const user of store.users.values()) {
      if (user.email.toLowerCase() === normalized) return user;
    }
    return null;
  },

  async findUserById(id: string): Promise<(User & { passwordHash: string }) | null> {
    if (isMongoConnected) {
      try {
        const doc = await (UserModel as any).findById(id).exec();
        if (doc) return formatUserDoc(doc);
      } catch (e) {
        // Fall through to memory store
      }
    }
    return store.users.get(id) || null;
  },

  async createUser(userData: Omit<User, 'id' | 'createdAt' | 'xp' | 'level' | 'streak' | 'completedLessons' | 'completedChallenges' | 'completedProjects' | 'learnedComponents' | 'achievements'> & { password: string }): Promise<User & { passwordHash: string }> {
    const passwordHash = await bcrypt.hash(userData.password, 10);
    const email = userData.email.toLowerCase().trim();

    if (isMongoConnected) {
      const userDoc = await (UserModel as any).create({
        fullName: userData.fullName,
        username: userData.username,
        email,
        passwordHash,
        role: userData.role || 'user',
        experienceLevel: userData.experienceLevel || 'Beginner',
        preferredLanguage: userData.preferredLanguage || 'cpp',
        preferredProgrammingLanguage: userData.preferredProgrammingLanguage || 'cpp',
        xp: 0,
        level: 1,
        streak: 1,
        lastActiveDate: new Date().toISOString(),
        completedLessons: [],
        completedChallenges: [],
        completedProjects: [],
        learnedComponents: [],
        achievements: []
      });
      return formatUserDoc(userDoc);
    }

    const id = 'usr_' + Math.random().toString(36).substring(2, 9);
    const newUser: User & { passwordHash: string } = {
      id,
      fullName: userData.fullName,
      username: userData.username,
      email,
      role: userData.role || 'user',
      experienceLevel: userData.experienceLevel || 'Beginner',
      preferredLanguage: userData.preferredLanguage || 'en',
      preferredProgrammingLanguage: userData.preferredProgrammingLanguage || 'cpp',
      xp: 0,
      level: 1,
      streak: 1,
      lastActiveDate: new Date().toISOString(),
      completedLessons: [],
      completedChallenges: [],
      completedProjects: [],
      learnedComponents: [],
      achievements: [],
      createdAt: new Date().toISOString(),
      passwordHash
    };
    store.users.set(id, newUser);
    return newUser;
  },

  async updateUserProgress(userId: string, updates: Partial<User>): Promise<(User & { passwordHash?: string }) | null> {
    if (updates.xp !== undefined) {
      updates.level = Math.floor(updates.xp / 200) + 1;
    }

    if (isMongoConnected) {
      try {
        const doc = await (UserModel as any).findByIdAndUpdate(userId, updates, { new: true }).exec();
        if (doc) return formatUserDoc(doc);
      } catch (e) {
        // Fall through to memory store
      }
    }

    const user = store.users.get(userId);
    if (!user) return null;
    const updated = { ...user, ...updates };
    store.users.set(userId, updated);
    return updated;
  },

  // Components
  async getComponents(category?: string, difficulty?: string, search?: string) {
    let list = Array.from(store.components.values());
    if (category) list = list.filter(c => c.category === category);
    if (difficulty) list = list.filter(c => c.difficulty === difficulty);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(c => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.tagline.toLowerCase().includes(q));
    }
    return list;
  },

  async getComponentById(id: string) {
    return store.components.get(id) || null;
  },

  // Courses & Lessons
  async getCourses() {
    return Array.from(store.courses.values()).sort((a, b) => a.level - b.level);
  },

  async getCourseById(id: string) {
    return store.courses.get(id) || null;
  },

  async getLessonById(courseId: string, lessonId: string) {
    const course = store.courses.get(courseId);
    if (!course) return null;
    return course.lessons.find(l => l.id === lessonId) || null;
  },

  // Challenges
  async getChallenges(difficulty?: string) {
    let list = Array.from(store.challenges.values());
    if (difficulty) list = list.filter(c => c.difficulty === difficulty);
    return list;
  },

  async getChallengeById(id: string) {
    return store.challenges.get(id) || null;
  },

  // Projects
  async getProjects(): Promise<RoboticsProject[]> {
    let seedProjects = Array.from(store.projects.values());
    if (isMongoConnected) {
      try {
        const mongoProjects = await (ProjectModel as any).find().exec();
        const customProjects = mongoProjects.map((doc: any) => formatProjectDoc(doc));
        return [...seedProjects, ...customProjects];
      } catch (e) {
        return seedProjects;
      }
    }
    return seedProjects;
  },

  async getProjectById(id: string): Promise<RoboticsProject | null> {
    if (isMongoConnected) {
      try {
        const doc = await (ProjectModel as any).findById(id).exec();
        if (doc) return formatProjectDoc(doc);
      } catch (e) {
        // Fall back to seed store
      }
    }
    return store.projects.get(id) || null;
  },

  async saveCustomProject(projectData: Omit<RoboticsProject, 'id'>, userId?: string): Promise<RoboticsProject> {
    if (isMongoConnected) {
      const doc = await (ProjectModel as any).create({ ...projectData, userId, isCustom: true });
      return formatProjectDoc(doc);
    }
    const id = 'proj_' + Math.random().toString(36).substring(2, 9);
    const newProj: RoboticsProject = { ...projectData, id };
    store.projects.set(id, newProj);
    return newProj;
  },

  // Achievements
  async getAchievements() {
    return Array.from(store.achievements.values());
  },

  // AI Conversations
  async getConversation(id: string) {
    if (isMongoConnected) {
      try {
        const doc = await (ConversationModel as any).findById(id).exec();
        if (doc) return formatConversationDoc(doc);
      } catch (e) {
        // Fallback
      }
    }
    return store.conversations.get(id) || null;
  },

  async saveConversation(id: string, userId: string, title: string, messages: AIChatMessage[]) {
    const conv = {
      id,
      userId,
      title,
      messages,
      updatedAt: new Date().toISOString()
    };

    if (isMongoConnected) {
      try {
        await (ConversationModel as any).findOneAndUpdate(
          { _id: id },
          { userId, title, messages, updatedAt: conv.updatedAt },
          { upsert: true, new: true }
        ).exec();
      } catch (e) {
        // Fallback to local store
      }
    }

    store.conversations.set(id, conv);
    return conv;
  },

  async getUserConversations(userId: string) {
    if (isMongoConnected) {
      try {
        const docs = await (ConversationModel as any).find({ userId }).sort({ updatedAt: -1 }).exec();
        return docs.map((d: any) => formatConversationDoc(d));
      } catch (e) {
        // Fallback
      }
    }
    return Array.from(store.conversations.values())
      .filter(c => c.userId === userId)
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }
};
