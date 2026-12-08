import { SiteLink } from "@/components/public/SiteLink";
import { ArrowUpRight } from "lucide-react";
import { DEFAULT_PROFILE } from "@/lib/content-types";
import { getProfile } from "@/lib/server/content";
import { FEATURED_PROJECTS } from "@/lib/portfolio-data";
import { SiteShell } from "@/components/public/SiteShell";
import About from "@/components/public/resume-template/About";
import Hero from "@/components/public/resume-template/Hero";
import Reveal from "@/components/public/Reveal";
import { PortfolioProjectCard } from "@/components/public/PortfolioProjectCard";
import { publicPageMetadata } from "@/lib/site-metadata";

export const dynamic = "force-dynamic";
export const metadata = {
  ...publicPageMetadata("/", "个人作品集", "记录我的项目、学习经历与持续成长。"),
  title: { absolute: "个人作品集" },
};

export default async function Home() {
  const profile = (await getProfile().catch(() => DEFAULT_PROFILE)) ?? DEFAULT_PROFILE;
  return <SiteShell profile={profile}><div className="portfolio-home">
    <Hero profile={profile} />

    <section className="portfolio-section" aria-labelledby="featured-projects-title">
      <Reveal className="portfolio-section-heading">
        <div>
          <p className="portfolio-kicker">SELECTED WORK</p>
          <h2 id="featured-projects-title">精选项目</h2>
          <p>精选 Java 后端 / 全栈业务系统与学习资料工具，展示事务并发、Redis 缓存限流、异常恢复和桌面交互方面的项目实践。</p>
        </div>
        <SiteLink className="portfolio-heading-link" href="/projects">查看全部项目 <ArrowUpRight size={16} aria-hidden="true" /></SiteLink>
      </Reveal>
      <div className="portfolio-featured-grid">
        {FEATURED_PROJECTS.map(project => <Reveal key={project.slug}><PortfolioProjectCard project={project} /></Reveal>)}
      </div>
    </section>

    <About profile={profile} />
  </div></SiteShell>;
}
