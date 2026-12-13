import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
    ...nextVitals,
    ...nextTypescript,
    {
        rules: {
            // French typography uses apostrophes naturally in JSX text.
            "react/no-unescaped-entities": "off"
        }
    },
    {
        files: [
            "app/components/seo/CookieBanner.tsx",
            "app/components/seo/useCookieConsent.ts",
            "components/ui/carousel.tsx"
        ],
        rules: {
            // These effects intentionally synchronize with browser storage and Embla events.
            "react-hooks/set-state-in-effect": "off"
        }
    },
    globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"])
]);
