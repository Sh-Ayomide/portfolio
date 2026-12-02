import SidebarPortfolioTemplate from "@/components/ui/sidebar-portfolio-template";

export default function App() {
  return (
    <SidebarPortfolioTemplate
      name="Ayomide Shuaib"
      role="Data Engineer"
      bio="Data Engineer from Nigeria building reliable, data-driven systems with a background in creative design."
      details={[
        { icon: "pin", label: "Nigeria" },
        { icon: "briefcase", label: "Data Engineer" },
        { icon: "spark", label: "Data quality & automation" },
      ]}
      socials={[
        { label: "LinkedIn", href: "https://www.linkedin.com/in/your-linkedin", icon: "linkedin" },
        { label: "GitHub", href: "https://github.com/your-github", icon: "github" },
        { label: "X", href: "https://x.com/your-x", icon: "x" },
      ]}
      email="ayomidewasiushuaib@gmail.com"
      headline="Data Engineer"
      tagline="Building reliable, data-driven systems that make data accurate, accessible, and useful."
      heroQuips={["pipeline running ✓", "data validated", "ETL shipped", "quality checks passed"]}
      about={[
        "I'm a Data Engineer from Nigeria with a background in creative design and a growing passion for building reliable, data-driven systems.",
        "My journey into data engineering began with a shift from working on visual designs to understanding how software, databases, and data work behind the scenes. Since then, I've been learning and working with Python, SQL, PostgreSQL, and data pipelines to solve practical engineering problems.",
        "At TaxStreem, I have gained hands-on experience working with data quality checks, database systems, ETL processes, and data automation in a real-world environment.",
        "I enjoy understanding how systems work, solving problems, and building solutions that make data accurate, accessible, and useful.",
      ]}
      keySkills={[
        "Python & SQL",
        "PostgreSQL & BigQuery",
        "ETL pipelines",
        "Data quality checks",
        "Data automation",
        "Schema documentation",
      ]}
      experience={[
        {
          company: "TaxStreem",
          logo: { src: "/taxstreem-logo.jpg", alt: "TaxStreem" },
          roles: [
            {
              title: "Data Engineer",
              type: "Intern",
              start: "May 2026",
              end: "Nov 2026",
              summary:
                "Worked with the Data and AI Engineering team on data infrastructure, automation, and data quality initiatives.",
              highlights: [
                "Developed read-only SQL data quality checks for ledger and transaction systems.",
                "Built data validation workflows to identify inconsistencies and potential financial data issues.",
                "Worked with Python, SQL, PostgreSQL, and BigQuery.",
                "Contributed to ETL and AI data inference pipelines.",
                "Supported database migration, schema documentation, and data integrity investigations.",
                "Worked with engineering teams to improve data reliability and visibility.",
              ],
              skills: [
                "Python & SQL",
                "PostgreSQL & BigQuery",
                "ETL pipelines",
                "Data quality checks",
                "Data automation",
                "Schema documentation",
              ],
            },
          ],
        },
      ]}
      education={[]}
      skills={[
        {
          name: "Data Engineering",
          items: [
            { name: "Python", level: 82, years: 1 },
            { name: "SQL", level: 85, years: 1 },
            { name: "ETL Pipelines", level: 78, years: 1 },
            { name: "Data Quality Checks", level: 80, years: 1 },
          ],
        },
        {
          name: "Databases & Tools",
          items: [
            { name: "PostgreSQL", level: 80, years: 1 },
            { name: "BigQuery", level: 72, years: 1 },
            { name: "Data Automation", level: 76, years: 1 },
            { name: "Schema Documentation", level: 74, years: 1 },
          ],
        },
      ]}
      contactTitle="Let's work with data"
      contactText="Interested in data engineering, collaboration, or opportunities? My inbox is open, and I'll get back to you as soon as I can."
      available={true}
      timeZone="Africa/Lagos"
      city="Nigeria"
      paper="#FFFFFF"
      darkPaper="#1A1A1A"
    />
  );
}
