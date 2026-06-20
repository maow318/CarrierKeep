import { getGithubEditUrl } from "@/site.config";

export type Confidence = "high" | "medium" | "low";

export type TriggerMethod = "topup" | "call" | "sms" | "data";

export type OfficialCheckMethod = "app" | "website" | "ussd" | "store" | "hotline";

export interface CarrierFrontmatter {
  slug: string;
  name: string;
  region: string;
  network: string;
  mvno: boolean;
  currency: string;
  retention_period_days: number;
  trigger_methods: TriggerMethod[];
  min_topup_amount: number;
  official_check_methods: OfficialCheckMethod[];
  ussd_code: string;
  official_url: string;
  notes: string;
  last_verified: string | Date;
  verified_by: string;
  confidence: Confidence;
}

export interface CarrierRecord extends CarrierFrontmatter {
  markdownPath: string;
  editUrl: string;
}

interface MarkdownModule {
  frontmatter: CarrierFrontmatter;
  Content: unknown;
}

const carrierModules = import.meta.glob<MarkdownModule>("../../content/carriers/*.md", {
  eager: true
});

export function toDateOnly(value: string | Date) {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  const text = String(value);
  const dateMatch = text.match(/^\d{4}-\d{2}-\d{2}/);

  return dateMatch ? dateMatch[0] : text;
}

function toMarkdownPath(path: string) {
  return path.replace("../../", "");
}

export function getCarriers(): CarrierRecord[] {
  return Object.entries(carrierModules)
    .map(([path, module]) => {
      const markdownPath = toMarkdownPath(path);

      return {
        ...module.frontmatter,
        last_verified: toDateOnly(module.frontmatter.last_verified),
        markdownPath,
        editUrl: getGithubEditUrl(markdownPath)
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name, "zh-Hans-CN"));
}

export function getRegions() {
  return Array.from(new Set(getCarriers().map((carrier) => carrier.region))).sort((a, b) =>
    a.localeCompare(b, "zh-Hans-CN")
  );
}

export function getTriggerLabel(method: TriggerMethod) {
  const labels: Record<TriggerMethod, string> = {
    topup: "充值",
    call: "通话",
    sms: "短信",
    data: "流量使用"
  };

  return labels[method] ?? method;
}

export function getCheckMethodLabel(method: OfficialCheckMethod) {
  const labels: Record<OfficialCheckMethod, string> = {
    app: "官方 App",
    website: "官网",
    ussd: "USSD",
    store: "线下门店",
    hotline: "客服热线"
  };

  return labels[method] ?? method;
}

export function getConfidenceLabel(confidence: Confidence) {
  const labels: Record<Confidence, string> = {
    high: "高",
    medium: "中",
    low: "低"
  };

  return labels[confidence] ?? confidence;
}
