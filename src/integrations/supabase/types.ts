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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      campaigns: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          discount_percent: number
          id: string
          theme: string
          title: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          discount_percent: number
          id?: string
          theme: string
          title: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          discount_percent?: number
          id?: string
          theme?: string
          title?: string
        }
        Relationships: []
      }
      contacts: {
        Row: {
          email: string
          id: string
          message: string | null
          name: string
          phone: string | null
          source: string | null
          timestamp: string
        }
        Insert: {
          email: string
          id?: string
          message?: string | null
          name: string
          phone?: string | null
          source?: string | null
          timestamp?: string
        }
        Update: {
          email?: string
          id?: string
          message?: string | null
          name?: string
          phone?: string | null
          source?: string | null
          timestamp?: string
        }
        Relationships: []
      }
      packages: {
        Row: {
          active: boolean
          cab_details: string | null
          created_at: string
          exclusions: string | null
          flight_details: string | null
          from_city: string
          hotel_details: string | null
          id: string
          inclusions: string | null
          price: number
          title: string
          to_city: string
        }
        Insert: {
          active?: boolean
          cab_details?: string | null
          created_at?: string
          exclusions?: string | null
          flight_details?: string | null
          from_city: string
          hotel_details?: string | null
          id?: string
          inclusions?: string | null
          price: number
          title: string
          to_city: string
        }
        Update: {
          active?: boolean
          cab_details?: string | null
          created_at?: string
          exclusions?: string | null
          flight_details?: string | null
          from_city?: string
          hotel_details?: string | null
          id?: string
          inclusions?: string | null
          price?: number
          title?: string
          to_city?: string
        }
        Relationships: []
      }
      passport_uploads: {
        Row: {
          confidence: number | null
          detected_country: string | null
          file_name: string
          file_path: string
          id: string
          public_url: string
          upload_time: string
          user_id: string | null
        }
        Insert: {
          confidence?: number | null
          detected_country?: string | null
          file_name: string
          file_path: string
          id?: string
          public_url: string
          upload_time?: string
          user_id?: string | null
        }
        Update: {
          confidence?: number | null
          detected_country?: string | null
          file_name?: string
          file_path?: string
          id?: string
          public_url?: string
          upload_time?: string
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          id: string
          is_admin: boolean
          user_id: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          is_admin?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          is_admin?: boolean
          user_id?: string
        }
        Relationships: []
      }
      search_logs: {
        Row: {
          activities: string[] | null
          budget_preference: string | null
          days: number | null
          departure_city: string | null
          departure_date: string | null
          destination: string | null
          id: string
          return_date: string | null
          theme: string | null
          timestamp: string
          travel_class: string | null
          user_id: string | null
        }
        Insert: {
          activities?: string[] | null
          budget_preference?: string | null
          days?: number | null
          departure_city?: string | null
          departure_date?: string | null
          destination?: string | null
          id?: string
          return_date?: string | null
          theme?: string | null
          timestamp?: string
          travel_class?: string | null
          user_id?: string | null
        }
        Update: {
          activities?: string[] | null
          budget_preference?: string | null
          days?: number | null
          departure_city?: string | null
          departure_date?: string | null
          destination?: string | null
          id?: string
          return_date?: string | null
          theme?: string | null
          timestamp?: string
          travel_class?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
