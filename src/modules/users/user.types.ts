interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: "Student" | "Admin";
}

interface UpdateProfileInput {
  fullName?: string;
}

export type { UserProfile, UpdateProfileInput };
