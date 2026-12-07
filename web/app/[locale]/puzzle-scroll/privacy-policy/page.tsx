import type { Metadata } from "next";
import PolicyView from "../../../components/PolicyView";
import { LOCALES, otherLanguages, policyFor, type Locale } from "../../../policies/puzzle-scroll";

// The Puzzle Scroll's privacy policy, next to /<locale>/bomb-puzzle/privacy-policy/.
// /<locale>/privacy-policy/ shows the same text for links already in the stores.

export const dynamicParams = false;

export function generateStaticParams(): Array<{ locale: Locale }> {
  return LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return { title: policyFor(params.locale).pageTitle };
}

export default function PuzzleScrollPrivacyPolicyPage({ params }: { params: { locale: string } }) {
  return (
    <PolicyView
      policy={policyFor(params.locale)}
      languages={otherLanguages(params.locale, "puzzle-scroll/privacy-policy")}
    />
  );
}
