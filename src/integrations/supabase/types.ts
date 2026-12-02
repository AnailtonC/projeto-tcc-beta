export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      career_results: {
        Row: {
          area_scores: NonNullable<Json>
          compatibility: number
          created_at: string
          explanation: string
          id: string
          recommended_area: string
          student_id: string
          test_id: string
        }
        ComputedFields: never
        Insert: {
          area_scores: NonNullable<Json>
          compatibility: number
          created_at?: string
          explanation?: string
          id?: string
          recommended_area: string
          student_id: string
          test_id: string
        }
        Update: {
          area_scores?: NonNullable<Json>
          compatibility?: number
          created_at?: string
          explanation?: string
          id?: string
          recommended_area?: string
          student_id?: string
          test_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "career_results_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "career_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      career_tests: {
        Row: {
          answers: NonNullable<Json>
          created_at: string
          id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          created_at?: string
          id?: string
          student_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          created_at?: string
          id?: string
          student_id?: string
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          status?: string
          subject: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          status?: string
          subject?: string
        }
        Relationships: []
      }
      courses: {
        Row: {
          area: string
          category: string
          cover_url: string | null
          created_at: string
          description: string
          id: string
          is_demo: boolean
          is_free: boolean
          level: string
          objectives: string[]
          price_label: string | null
          status: string
          teacher_id: string | null
          teacher_name: string
          title: string
          updated_at: string
          workload_hours: number | null
        }
        ComputedFields: never
        Insert: {
          area: string
          category?: string
          cover_url?: string | null
          created_at?: string
          description?: string
          id?: string
          is_demo?: boolean
          is_free?: boolean
          level?: string
          objectives?: string[]
          price_label?: string | null
          status?: string
          teacher_id?: string | null
          teacher_name?: string
          title: string
          updated_at?: string
          workload_hours?: number | null
        }
        Update: {
          area?: string
          category?: string
          cover_url?: string | null
          created_at?: string
          description?: string
          id?: string
          is_demo?: boolean
          is_free?: boolean
          level?: string
          objectives?: string[]
          price_label?: string | null
          status?: string
          teacher_id?: string | null
          teacher_name?: string
          title?: string
          updated_at?: string
          workload_hours?: number | null
        }
        Relationships: []
      }
      enrollments: {
        Row: {
          course_id: string
          created_at: string
          id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          student_id: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_progress: {
        Row: {
          completed: boolean
          completed_at: string
          course_id: string
          id: string
          lesson_id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          completed_at?: string
          course_id: string
          id?: string
          lesson_id: string
          student_id: string
        }
        Update: {
          completed?: boolean
          completed_at?: string
          course_id?: string
          id?: string
          lesson_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          content: string
          course_id: string
          created_at: string
          description: string
          exercise: string | null
          id: string
          order_index: number
          title: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string
          course_id: string
          created_at?: string
          description?: string
          exercise?: string | null
          id?: string
          order_index?: number
          title: string
          video_url?: string | null
        }
        Update: {
          content?: string
          course_id?: string
          created_at?: string
          description?: string
          exercise?: string | null
          id?: string
          order_index?: number
          title?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lessons_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      linkedin_checklist: {
        Row: {
          checklist_data: NonNullable<Json>
          id: string
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          checklist_data?: NonNullable<Json>
          id?: string
          student_id: string
          updated_at?: string
        }
        Update: {
          checklist_data?: NonNullable<Json>
          id?: string
          student_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      materials: {
        Row: {
          course_id: string
          created_at: string
          created_by: string | null
          description: string | null
          external_url: string | null
          file_url: string | null
          id: string
          lesson_id: string | null
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          external_url?: string | null
          file_url?: string | null
          id?: string
          lesson_id?: string | null
          title: string
          type: string
        }
        Update: {
          course_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          external_url?: string | null
          file_url?: string | null
          id?: string
          lesson_id?: string | null
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "materials_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "materials_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          email: string | null
          full_name: string
          headline: string | null
          id: string
          institution: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          headline?: string | null
          id: string
          institution?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          headline?: string | null
          id?: string
          institution?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      project_info: {
        Row: {
          acknowledgments: string
          course: string
          credits: string
          id: number
          institution: string
          objective: string
          presentation: string
          purpose: string
          technologies: string[]
          updated_at: string
          version: string
          year: string
        }
        ComputedFields: never
        Insert: {
          acknowledgments?: string
          course?: string
          credits?: string
          id?: number
          institution?: string
          objective?: string
          presentation?: string
          purpose?: string
          technologies?: string[]
          updated_at?: string
          version?: string
          year?: string
        }
        Update: {
          acknowledgments?: string
          course?: string
          credits?: string
          id?: number
          institution?: string
          objective?: string
          presentation?: string
          purpose?: string
          technologies?: string[]
          updated_at?: string
          version?: string
          year?: string
        }
        Relationships: []
      }
      project_people: {
        Row: {
          created_at: string
          group_type: string
          id: string
          link_url: string | null
          name: string
          order_index: number
          photo_url: string | null
          role: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_type: string
          id?: string
          link_url?: string | null
          name: string
          order_index?: number
          photo_url?: string | null
          role?: string
        }
        Update: {
          created_at?: string
          group_type?: string
          id?: string
          link_url?: string | null
          name?: string
          order_index?: number
          photo_url?: string | null
          role?: string
        }
        Relationships: []
      }
      student_projects: {
        Row: {
          created_at: string
          demo_url: string | null
          description: string
          github_url: string | null
          id: string
          image_url: string | null
          status: string
          student_id: string
          technologies: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          demo_url?: string | null
          description?: string
          github_url?: string | null
          id?: string
          image_url?: string | null
          status?: string
          student_id: string
          technologies?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          demo_url?: string | null
          description?: string
          github_url?: string | null
          id?: string
          image_url?: string | null
          status?: string
          student_id?: string
          technologies?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      teacher_applications: {
        Row: {
          created_at: string
          expertise: string | null
          id: string
          professional_bio: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expertise?: string | null
          id?: string
          professional_bio: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          expertise?: string | null
          id?: string
          professional_bio?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_set_role: {
        Args: {
          _grant: boolean
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: undefined
      }
      admin_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      can_teach: { Args: { _user_id: string }; Returns: boolean }
      course_visible: { Args: { _course_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_active_user: { Args: { _user_id: string }; Returns: boolean }
      is_student_of_teacher: { Args: { _student: string }; Returns: boolean }
      owns_course: { Args: { _course_id: string }; Returns: boolean }
      review_teacher_application: {
        Args: { _application_id: string; _approve: boolean; _note?: string }
        Returns: undefined
      }
      teachers_enabled: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "teacher" | "student"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "teacher", "student"],
    },
  },
} as const
