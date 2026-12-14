import { PortfolioDocument } from "../document";
import { metadataFor } from "../seo";

export const metadata = metadataFor("fa");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PortfolioDocument lang="fa">{children}</PortfolioDocument>;
}
