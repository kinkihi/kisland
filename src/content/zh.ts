import type { SiteContent } from './types';

/**
 * Chinese copy layer — placeholders only for a public repo.
 * Replace values here (or add `en.ts` later) without touching layout components.
 * Do NOT commit internal metrics, dashboard numbers, or private Figma/Feishu links.
 */
export const zh: SiteContent = {
  locale: 'zh-CN',
  brand: 'Kisland',
  owner: {
    name: '韩静烨',
    nameEn: 'Jing',
    role: 'Product & Design Lead',
    org: 'D5（Dimension5）',
  },
  meta: {
    title: 'Kisland — 韩静烨 · Product & Design Lead',
    description:
      '韩静烨（Jing）的求职作品集。产品与设计负责人，负责 D5 Render、D5 Arco、D5 Lite。占位内容，待正式素材替换。',
  },
  nav: [
    { label: '作品', href: '#work' },
    { label: 'Lab', href: '/lab/sun-position' },
    { label: '联系', href: '#contact' },
  ],
  home: {
    hero: {
      brand: 'Kisland',
      headline: '产品与设计负责人 · 让专业工具在真实创作流程里站得住',
      support:
        '我在 D5 负责 Render（实时建筑渲染）、Arco（AI 设计助手 · 无限画布）与 Lite（插件渲染）。这里整理公开可讲述的产品判断与案例骨架——正式指标与录屏待替换。',
      primaryCta: { label: '查看作品', href: '#work' },
      secondaryCta: { label: '联系', href: '#contact' },
    },
    render: {
      eyebrow: 'D5 Render',
      title: '让建筑设计师在 D5 里完成一个可控的镜头',
      body: '围绕「视频」这条产线：从可预览的镜头语言，到可导出的成片路径。本页为公开占位——前后对比录屏与口径说明待补。',
      href: '/work/render',
      media: {
        kind: 'video',
        label: '【占位视频】同一环绕镜头 · 新旧流程对比（待替换）',
        aspect: '21/9',
      },
    },
    arco: {
      eyebrow: 'D5 Arco',
      title: '为创作连续性设计：画布用得多，对话用得少',
      body: '核心判断：不要把聊天次数当成成功指标。案例讲同项目如何在画布上延续修改。指标与真实任务回放待替换。',
      href: '/work/arco',
      media: {
        kind: 'image',
        label: '【占位图】无限画布 · 同项目延续修改（待替换）',
        aspect: '16/9',
      },
    },
    lite: {
      eyebrow: 'D5 Lite',
      title: '短案例：刻意没有做成什么',
      body: 'Lite 是插件渲染。这里不讲功能清单，而讲边界——哪些能力被有意收束，以保持轻量与嵌入场景的清晰。',
      href: '/work/lite',
    },
    lab: {
      eyebrow: 'Lab',
      title: '一个可分享的交互概念',
      items: [
        {
          slug: 'sun-position',
          title: '太阳位置',
          badge: '交互概念 · 未上线',
          summary: '建筑场景里调节太阳方位与高度的概念原型。',
          href: '/lab/sun-position',
        },
      ],
    },
    footer: {
      about:
        '韩静烨（Jing）· Product & Design Lead at D5。求职作品集首版：结构已定，公开素材与指标以可替换占位呈现。',
      contactLabel: '联系',
      contacts: [
        {
          label: 'GitHub',
          href: 'https://github.com/kinkihi',
          note: '公开主页',
        },
        {
          label: 'Email（占位）',
          href: 'mailto:hello@example.com',
          note: '替换为正式邮箱',
        },
      ],
      note: '本站为静态站点。内部数据、飞书文档与未公开设计稿不会出现在此仓库。',
    },
  },
  cases: {
    render: {
      slug: 'render',
      product: 'D5 Render',
      title: '让建筑设计师在 D5 里完成一个可控的镜头',
      summary:
        '把「能预览」推进到「能成片」：镜头可控、路径可预期、导出可完成。以下为公开占位文案与指标槽位。',
      role: '产品与设计负责人（占位：个人贡献边界待确认）',
      timeline: '占位时间线 · 例如 2024–2025',
      status: '已发布产品线 · 案例素材待替换',
      heroMedia: {
        kind: 'video',
        label: '【占位视频】可控镜头演示（待替换正式录屏）',
        aspect: '21/9',
      },
      metrics: [
        {
          label: '核心指标（占位）',
          value: 'XX%',
          note: '口径：版本 / 周期 / 分母待填写。国内与全球请分列。',
        },
        {
          label: '解释取舍的指标（占位）',
          value: '—',
          note: '例如未发起导出的比例等，确认可公开后再填。',
        },
      ],
      sections: [
        {
          heading: '命题',
          body: [
            '建筑师需要的不只是漂亮静帧，而是一段可控的镜头语言：运镜、节奏、导出路径都要在专业软件里站得住。',
            '本段为占位叙述，待用真实用户路径与前后对比录屏替换。',
          ],
        },
        {
          heading: '产品判断',
          body: [
            '优先打通「预览 → 调整 → 导出」的闭环，而不是堆叠孤立的视频特效入口。',
            '成功标准偏向「完成一次可交付的镜头」，而非单纯的功能点击量。',
          ],
          media: {
            kind: 'image',
            label: '【占位图】镜头控制界面示意（非内部截图）',
            aspect: '16/9',
          },
        },
        {
          heading: '结果与待补素材',
          body: [
            '指标槽位见上。正式数字需注明版本、统计周期、分母，并区分国内 / 全球口径。',
            '最缺素材：同一环绕镜头的新旧流程录屏。',
          ],
        },
        {
          heading: '版本时间轴（占位）',
          body: [
            '此处预留产品版本节点（例如 2.x → 3.x）。仅放可公开的版本名与主题，不放内部路线图。',
          ],
        },
      ],
      next: { href: '/work/arco', label: '下一篇：D5 Arco' },
    },
    arco: {
      slug: 'arco',
      product: 'D5 Arco',
      title: '为创作连续性设计',
      summary:
        'AI 设计助手 + 无限画布。关键判断：画布上的延续修改，比对话轮次更能说明产品是否帮上忙。',
      role: '产品与设计负责人（占位）',
      timeline: '占位时间线 · 正式上线日待填写',
      status: '已上线 · 案例回放待替换',
      heroMedia: {
        kind: 'image',
        label: '【占位图】无限画布氛围（待替换）',
        aspect: '21/9',
      },
      metrics: [
        {
          label: '核心指标（占位）',
          value: 'XX%',
          note: '例如换天再次生成 / 同画布延续——确认可公开后填写。',
        },
        {
          label: '解释取舍的指标（占位）',
          value: '—',
          note: '用于说明「为何不把聊天次数当目标」。',
        },
      ],
      sections: [
        {
          heading: '命题',
          body: [
            '生成只是起点。设计师真正需要的是：回到同一个项目，基于已有图像继续改。',
          ],
        },
        {
          heading: '产品判断',
          body: [
            '画布用得多、对话用得少——交互与指标都应服务「创作连续性」，而不是聊天活跃度。',
            '本段为占位，待补一次真实的同项目延续修改任务回放。',
          ],
          media: {
            kind: 'video',
            label: '【占位视频】同项目延续修改（待替换）',
            aspect: '16/9',
          },
        },
        {
          heading: '结果与待补素材',
          body: [
            '公开指标前请完成「可公开清单」核对。国内与全球口径不同时必须分列，并写明分母。',
          ],
        },
      ],
      next: { href: '/work/lite', label: '下一篇：D5 Lite' },
    },
    lite: {
      slug: 'lite',
      product: 'D5 Lite',
      title: '刻意没有做成什么',
      summary:
        '插件渲染要轻、要嵌得进宿主工作流。这篇短案例只谈边界与取舍，不展开功能百科。',
      role: '产品与设计负责人（占位）',
      timeline: '占位',
      status: '已发布 · 短述',
      heroMedia: {
        kind: 'image',
        label: '【占位图】Lite 嵌入场景示意（待替换）',
        aspect: '16/9',
      },
      metrics: [],
      sections: [
        {
          heading: '取舍',
          body: [
            '占位：列出 2–3 条「没有做」的能力，以及为什么——例如避免把完整 Render 能力塞进插件，导致安装与心智负担失控。',
            '正式文案需区分已发布 / 探索 / 延期，并避免内部路线图表述。',
          ],
        },
        {
          heading: '留下的形状',
          body: [
            '占位：用一两句话描述 Lite 在生态里的位置——轻量渲染入口，而不是第二个全能宿主。',
          ],
        },
      ],
      next: { href: '/lab/sun-position', label: 'Lab：太阳位置' },
    },
  },
  lab: {
    sunPosition: {
      title: '太阳位置',
      badge: '交互概念 · 未上线',
      summary:
        '在建筑场景语境下，用方位角与高度角理解日光方向。这是可分享的交互概念原型，不是线上产品功能。',
      instructions: [
        '拖动滑杆调节方位角（Azimuth）与高度角（Elevation）。',
        '观察地面阴影方向与天空光感变化。',
        '支持键盘：Tab 聚焦滑杆，方向键微调。',
      ],
      disclaimer:
        '概念原型 · 视觉为示意，不代表 D5 产品内实际实现。未上线。',
    },
  },
};
