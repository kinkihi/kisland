export type MetricPlaceholder = {
  label: string;
  value: string;
  note: string;
};

export type MediaPlaceholder = {
  kind: 'image' | 'video';
  label: string;
  aspect?: '16/9' | '4/3' | '1/1' | '21/9';
};

export type CaseSection = {
  heading: string;
  body: string[];
  media?: MediaPlaceholder;
};

export type CaseStudy = {
  slug: string;
  product: string;
  title: string;
  summary: string;
  role: string;
  timeline: string;
  status: string;
  heroMedia: MediaPlaceholder;
  metrics: MetricPlaceholder[];
  sections: CaseSection[];
  next?: { href: string; label: string };
};

export type LabItem = {
  slug: string;
  title: string;
  badge: string;
  summary: string;
  href: string;
};

export type SiteContent = {
  locale: string;
  brand: string;
  owner: {
    name: string;
    nameEn: string;
    role: string;
    org: string;
  };
  meta: {
    title: string;
    description: string;
  };
  nav: { label: string; href: string }[];
  home: {
    hero: {
      brand: string;
      headline: string;
      support: string;
      primaryCta: { label: string; href: string };
      secondaryCta: { label: string; href: string };
    };
    render: {
      eyebrow: string;
      title: string;
      body: string;
      href: string;
      media: MediaPlaceholder;
    };
    arco: {
      eyebrow: string;
      title: string;
      body: string;
      href: string;
      media: MediaPlaceholder;
    };
    lite: {
      eyebrow: string;
      title: string;
      body: string;
      href: string;
    };
    lab: {
      eyebrow: string;
      title: string;
      items: LabItem[];
    };
    footer: {
      about: string;
      contactLabel: string;
      contacts: { label: string; href: string; note?: string }[];
      note: string;
    };
  };
  cases: Record<'render' | 'arco' | 'lite', CaseStudy>;
  lab: {
    sunPosition: {
      title: string;
      badge: string;
      summary: string;
      instructions: string[];
      disclaimer: string;
    };
  };
};
