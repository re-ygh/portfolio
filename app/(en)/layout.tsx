import { PortfolioDocument } from "../document";
import { metadataFor } from "../seo";

export const metadata = metadataFor("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PortfolioDocument lang="en">{children}</PortfolioDocument>;
}
