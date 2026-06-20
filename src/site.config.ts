export const siteConfig = {
  name: "CarrierKeep",
  description: "结构化记录全球运营商保号规则、最低充值金额和动账触发方式。",
  githubRepoUrl: "https://github.com/maow318/CarrierKeep",
  githubBranch: "main"
};

export function getGithubEditUrl(markdownPath: string) {
  const cleanRepo = siteConfig.githubRepoUrl.replace(/\/$/, "");
  return `${cleanRepo}/edit/${siteConfig.githubBranch}/${markdownPath}`;
}
