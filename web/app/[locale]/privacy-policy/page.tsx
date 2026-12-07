import type { Metadata } from "next";
import PolicyView from "../../components/PolicyView";
import { LOCALES, otherLanguages, policyFor, type Locale } from "../../policies/puzzle-scroll";

// The Puzzle Scroll's privacy policy at its first address, /<locale>/privacy-policy/, which the
// App Store and Google Play already link to. The same page: /<locale>/puzzle-scroll/privacy-policy/.

export const dynamicParams = false;

export function generateStaticParams(): Array<{ locale: Locale }> {
  return LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return { title: policyFor(params.locale).pageTitle };
}

export default function PrivacyPolicyPage({ params }: { params: { locale: string } }) {
  return <PolicyView policy={policyFor(params.locale)} languages={otherLanguages(params.locale, "privacy-policy")} />;
}
