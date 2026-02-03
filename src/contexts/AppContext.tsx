"use client";

import { useAuth0 } from "@auth0/auth0-react";
import React from "react";
import { UserType } from "../types/user";

export interface IContextProps {
	user: UserType | null;
	isLoading: boolean;
	isAuthenticated: boolean;
}

const AppContext = React.createContext<IContextProps>({
	user: null,
	isLoading: true,
	isAuthenticated: false,
});

interface IProviderProps {
	children: React.ReactNode;
}

export function AppProvider({ children }: IProviderProps) {
	const { isAuthenticated, isLoading, user } = useAuth0();

	const contextPayload = React.useMemo(
		() => ({
			user: user as UserType,
			isLoading,
			isAuthenticated,
		}),
		[user, isLoading, isAuthenticated],
	);

	return <AppContext.Provider value={contextPayload}>{children}</AppContext.Provider>;
}

export const useApp = (): IContextProps => {
	const context = React.useContext(AppContext);

	if (!context) {
		throw new Error("useApp must be used within an AppProvider");
	}

	return context;
};
