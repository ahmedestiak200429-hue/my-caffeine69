import { type TeacherProfile, UserRole, createActor } from "@/backend";
import type { AppUserRole } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { useQuery } from "@tanstack/react-query";

export function useIsAdminQuery() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { isAuthenticated } = useInternetIdentity();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    staleTime: 30_000,
  });
}

export function useCallerRoleQuery() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { isAuthenticated } = useInternetIdentity();
  return useQuery<UserRole>({
    queryKey: ["callerRole"],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    staleTime: 30_000,
  });
}

export function useAuth() {
  const { login, clear, isAuthenticated, isInitializing, loginStatus } =
    useInternetIdentity();
  const queryClient = useQueryClient();
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { data: isAdminData } = useIsAdminQuery();
  const { data: roleData } = useCallerRoleQuery();

  const { data: teacherProfile } = useQuery<TeacherProfile | null>({
    queryKey: ["callerTeacherProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerTeacherProfile();
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    staleTime: 30_000,
  });

  const isLoggingIn = loginStatus === "logging-in";

  let userRole: AppUserRole = "guest";
  if (isAuthenticated) {
    if (isAdminData === true) {
      userRole = "admin";
    } else if (roleData === UserRole.user && teacherProfile != null) {
      userRole = "teacher";
    } else if (roleData === UserRole.user) {
      userRole = "student";
    } else {
      userRole = "guest";
    }
  }

  const logout = () => {
    clear();
    queryClient.clear();
  };

  return {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    userRole,
    isAdmin: userRole === "admin",
    isTeacher: userRole === "teacher",
    login,
    logout,
  };
}
