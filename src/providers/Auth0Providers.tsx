"use client";

import { Auth0Provider } from "@auth0/auth0-react";
import { StrictMode, useEffect, useState } from "react";

export default function Auth0Providers({ children }: { children: React.ReactNode }) {
	const [isMounted, setIsMounted] = useState(false);

	useEffect(() => {
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setIsMounted(true);
	}, []);

	if (!isMounted) {
		return <>{children}</>;
	}

	return (
		<StrictMode>
			<Auth0Provider
				domain={process.env.NEXT_PUBLIC_AUTH0_DOMAIN!}
				clientId={process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID!}
				authorizationParams={{
					redirect_uri: typeof window !== "undefined" ? window.location.origin : "",
				}}
				useRefreshTokens={true}
				cacheLocation='localstorage'
			>
				{children}
			</Auth0Provider>
		</StrictMode>
	);
}
