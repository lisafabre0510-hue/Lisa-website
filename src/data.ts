/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArchiveEntry, CollectionItem, RawFeedPhoto, ManifestoQuote } from './types';

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: 'v_01',
    code: 'V_01 ORIGIN',
    title: 'V_01 ORIGIN',
    subtitle: 'A study in raw concrete and silk.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHlCC1Q6YqeTR4NdEIuKTFftN4BGa0hM31b0NowREwpA00NdKYne8Tc-HWQ_WSVvt3KvqyrgRkz76p3QN7Ee7QLltF0oyMpOQfIdhHylBTDRHEAp2Da9aCSBP_93Ea8FPJpZJO5lpYvVojJoH-Fkn5v7w3R0ZzpUCDbiKV5NB-hfOkNWtKt5gCRFUKlCOJHSkopFDHs_IkjoSRw6rGkX5kslR_H1iY66Gq9ePbBdEeYMofNJCT9DGA9PPX97pzrfPtU7dNt4ca6fA',
    description: 'A structural exploration that bridges the visual gap between cold industrial textures and fluid biological silhouettes. Origin acts as our fundamental template, presenting tailored outerwear with raw structural seams.',
    year: '2024',
    materials: ['Raw Concrete Fiber', 'Raw Unwashed Silk', 'Organic Wool Weave'],
    specs: {
      photographer: 'Elara Vance',
      location: 'Berlin Vault No. 3',
      model: 'Anri K.'
    }
  },
  {
    id: 'v_02',
    code: 'V_02 TENSION',
    title: 'V_02 TENSION',
    subtitle: 'Exploring the threshold between architectural structure and human movement.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHh7u9xIWJqXqTDDN0zs59nZIvwUFV8Y49r457FwRmSW_tBu-m3WqqUU6PubmWIyKTTeGHlmkycj7sh5snVr6O6kY7HZBY13Jx30uYHFzIchA8t1cKxqXQht6dkXYTFDeXcxh5sWcfghA5m0Og9QGWZJd2iXQMAzXB7TgexpCZK1k6zEb181jaOHneTyRCQujzfriUyJBrGz3CJJqfPvvtj_iVv14A0j9LXZob6JG0TB_AIRb78SDALohYJ8THtHPsboaqJi_CEc',
    description: 'An aggressive manifestation of draped canvas held under physical strain. Tension utilizes deconstructed forms to mimic tensile architectural cable networks wrapped intimately around the active physical form.',
    year: '2024',
    materials: ['Deconstructed Heavily Carded Cotton', 'Elastic Cord Fastenings', 'Oxidized Steel Staples'],
    specs: {
      photographer: 'Soren Ward',
      location: 'Southbank Undercroft',
      model: 'Káii Eáston'
    }
  },
  {
    id: 'g_03',
    code: 'DISRUPTIVE SYMMETRY',
    title: 'DISRUPTIVE SYMMETRY',
    subtitle: 'A timeline of radical architectural and physical experimentation.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK-CbL8SkvIkArpJzdDbFSuhWXEcwMrepIpm2qqGrbelKk5kqgZNMS4VBQ9ZZkchUcBD2MEJgjPZBa_N87Hyk5xAX74CHVm17Uzl9VyMSgp079VO4GUl9UhWMIq8v44o7kaDIY8w04Xnn1xw0YnXzbRCQxYxpP46eQuYIMCn2uxinBSOrg4wmAWMREfqakAORsDytD8J2yf7iLx4Cig_zaRh6DlxYWHgo3OnCU4eunJcGRiJnvVNZcxtJQSfJv_cnR-OkNBtqkBOw',
    description: 'Symmetry is shattered through hyper-extended epaulets and layered structural plates. This piece acts as a physical manifesto against sterile mass consumerism, insisting on manually tailored complexity.',
    year: '2024',
    materials: ['Laminated Leather Shingles', 'Brushed Aluminium Braces', 'Stitch-reinforced Sailcloth'],
    specs: {
      photographer: 'Elara Vance',
      location: 'Nantes Concrete Silos',
      model: 'Leon Ross'
    }
  }
];

export const COLLECTION_ITEMS: CollectionItem[] = [
  {
    id: 'sonic',
    category: '01 / SONIC ARCHIVE',
    title: 'Noisy Silence',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClRu-HaouGAoDzYmvZSje-CJReqnzpVmgcrh4VIyWZksep5jYrYRn0Sfu6a7c7au_nZca1jj5zRQndXWO2pKRiRwFuF4Fx-_EdCw1nILi0QFud6M91REG2Vjc09GbPSKpogZq4mTrqT-m3o5fp0PwdjTjBHPd-hndr7ROlx6STWinELsKHsIFn2aLTGBT7AJs3SKjW1Yb8mxMjyT1RykDVJenu6epBXnvSV4lR32GC6QOpP3NwsmOaV0uXgslYfkxg4dnweqpHimU',
    description: 'Investigating the intersection of industrial ambient noise and classical composition in modern cinema.',
    numberCode: 'T_001_SONIC',
    linkText: 'Play Waveform'
  },
  {
    id: 'film',
    category: '02 / FILM',
    title: 'Monochrome Dreams',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1aoSMsWvY4SkauYKg_47slVuR1Jxl3OKp-LX3Z3Sr54z6_QnxJeeQ0hJ8nHvK8Hwl2NZA6bW0uCb6IC4be_yJYIUL7ujcZGNY_LybIiEbkWlHBeGn-XhcyB-F5Qzksr0OzMS2ROrpRq9ABmZDyOEVNu6qQVO8IeFibT-85upbof50dcTbcLolfej4qFQoq627PfTKS7kbn7OryS7_tn-QawGCLYC_xilr_QvASkRZXHVjQw92ZbzmJwH7c6ZaV-ZQYFyVicWgmhk',
    description: 'The resurgence of 35mm storytelling in a digital era. Raw film reels and chemical burns as art.',
    numberCode: 'A_35_REEL',
    linkText: 'View Reel'
  },
  {
    id: 'primitive',
    category: '03 / CULTURE',
    title: 'The New Primitive',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAt13HEeXaWgOTyfoTIFyur0-0oNg_qHpG0uPsJZY4VObg5zK8g8_d02Uhq0gG2iwnIAiW-SLXezhjkTyT1a9PEDyYjEo-2Z8KUJ-gPHtqHNYVHaYE5cUGLPBcswAbeXmQHVv_diLUBznzOEtnGmT2xg0byR_yF2IjusUgnViJ9EaHs8k4GmtRBK6G_2-v9oc3o_ZXIw45w2n2iBnc4x-VZU7wbMfoaOCxSWYDesmzMmta5WghCBmkV0EDTWYW2qVONBsb4iJWvXWo',
    description: 'A study of pre-digital cultural markers, deconstructed tribal face paint, and protective ceremonial armor translated to haute couture.',
    numberCode: 'C_090_PRIM',
    linkText: 'Read Story',
    hasOverlayBorder: true
  }
];

export const INITIAL_RAW_FEED: RawFeedPhoto[] = [
  {
    id: 'raw_1',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGO02Wn22GnFZAcX84uv-mPXq7VPUSRUH53vv77JZRll2pM2H6irMnfXp_is0wza1vWL7-3p2XVSOp2brzydR0-Z9BzIJcMCEeRrYzBDcyvPqd73dhzQ7LizVqnup01GecbrPaQ88qFgoChsoscgutJcU6TjtmVs79DSyOjpksgkt_TQhpiXWT_ix4AgPbZiHG1shXRV5dxjFPgwnkBpYwwel3lzsW5JeB5dcDru2jehnq7DDMHyKZ91g623doP3zp80W_msQV-o0',
    title: 'TACTILE RIOT',
    timestamp: 'DEC 2023 // 11:59PM',
    author: 'Elara Vance'
  },
  {
    id: 'raw_2',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCILb_Xi31l7l9ssJAWCg1F4WLrHEUiyuaUPienn1-q1mWQzsObiMswL9HYmPIpdTNbPpYOKpU5UuRVAOt_3Q0TlN_K2F4Y3hIoQwGwSZgZqrgmq80PMPvwrnkuHgd49nYBQNeWafFEOlyQJ6w2hR7zJc60O2s1CX74hO1eZ3GfiHQc21w6bGivGJG9T09W6EoWgNvYjTt94gV9WFiecRji3DmP8H0K_Y1UuNxTLpxN2iVg4ivGSTGdKRwgzW9Wi6j63tB5oRqKLUU',
    title: 'MATERIAL COMPOSITION',
    timestamp: 'JAN 2024 // 08:30AM',
    author: 'Dieter S.'
  },
  {
    id: 'raw_3',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCv1N4JUHIXQ3nssflbx4Y9uxnR3lcL8Z4BRR7k5Cyyl5kck1JOu1VAWIL8_GhSHl9lwHLRJ63pIFD-OMrDsG3XpFtKmQ82U0OqbBA_Pb-nBmmC9CNmPLlub4nFnDGDUdhplvItwoI9SUX1XCPVHidQs8ZFl95UAfBMVKWyXLn5PsqAcETTbpVHwCxk8jeo5i_R17tzMSgzDIjafFzOZfRBUgyiymjHw6enrYaqXoGpelDOAur5kssBPS7VeA78I1RmK7SLRxbUtL8',
    title: 'SILENT WITHERING',
    timestamp: 'FEB 2024 // 04:12PM',
    author: 'Yuki M.'
  }
];

export const MANIFESTO_QUOTES: ManifestoQuote[] = [
  {
    id: 'q1',
    text: 'Style is a violent act of self-preservation.',
    author: 'Káii Eáston',
    year: '2024'
  },
  {
    id: 'q2',
    text: 'Art is not a mirror held up to reality but a hammer with which to shape it.',
    author: 'Bertolt Brecht (Deconstructive Edit)',
    year: '1937'
  },
  {
    id: 'q3',
    text: 'The modern silhouette is not about hiding the body, but about framing the void around it.',
    author: 'Yohji Yamamoto (Inspired Translation)',
    year: '1999'
  },
  {
    id: 'q4',
    text: 'Brutalism is the absolute rejection of the decorative lie. If it is concrete, let it scream concrete.',
    author: 'Claude Parent (Tactile Remix)',
    year: '1966'
  }
];
