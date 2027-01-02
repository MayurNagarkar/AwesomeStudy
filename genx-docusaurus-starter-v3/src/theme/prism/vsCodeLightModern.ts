import type {PrismTheme} from 'prism-react-renderer';

/**
 * Official VS Code "Light Modern" syntax theme (light_modern.json + light_plus.json + light_vs.json).
 */
const vsCodeLightModern: PrismTheme = {
  plain: {
    color: '#3B3B3B',
    backgroundColor: '#FFFFFF',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: {
        color: '#008000',
      },
    },
    {
      types: ['punctuation', 'operator', 'combinator'],
      style: {
        color: '#3B3B3B',
      },
    },
    {
      types: ['string', 'char', 'template-string', 'inserted', 'deleted'],
      style: {
        color: '#A31515',
      },
    },
    {
      types: ['number', 'unit'],
      style: {
        color: '#098658',
      },
    },
    {
      types: ['keyword', 'boolean', 'storage', 'important', 'builtin'],
      style: {
        color: '#0000FF',
      },
    },
    {
      types: ['control-flow', 'module', 'atrule'],
      style: {
        color: '#AF00DB',
      },
    },
    {
      types: ['function', 'function-variable', 'method', 'annotation', 'decorator'],
      style: {
        color: '#795E26',
      },
    },
    {
      types: [
        'class-name',
        'maybe-class-name',
        'namespace',
        'type',
        'interface',
        'generics',
      ],
      style: {
        color: '#267F99',
      },
    },
    {
      types: ['variable', 'parameter', 'imports', 'exports'],
      style: {
        color: '#001080',
      },
    },
    {
      types: ['constant', 'symbol'],
      style: {
        color: '#0070C1',
      },
    },
    {
      types: ['property', 'key'],
      style: {
        color: '#0451A5',
      },
    },
    {
      types: ['regex'],
      style: {
        color: '#811F3F',
      },
    },
    {
      types: ['tag'],
      style: {
        color: '#800000',
      },
    },
    {
      types: ['attr-name'],
      style: {
        color: '#E50000',
      },
    },
    {
      types: ['attr-value'],
      languages: ['markup', 'html', 'xml', 'svg', 'jsx', 'tsx'],
      style: {
        color: '#0000FF',
      },
    },
    {
      types: ['selector', 'class', 'id', 'pseudo-class', 'pseudo-element'],
      languages: ['css', 'scss', 'less'],
      style: {
        color: '#800000',
      },
    },
    {
      types: ['property'],
      languages: ['css', 'scss', 'less'],
      style: {
        color: '#E50000',
      },
    },
    {
      types: ['hexcode', 'color', 'function'],
      languages: ['css', 'scss', 'less'],
      style: {
        color: '#0451A5',
      },
    },
    {
      types: ['property'],
      languages: ['json'],
      style: {
        color: '#0451A5',
      },
    },
    {
      types: ['key', 'atrule'],
      languages: ['yaml', 'yml'],
      style: {
        color: '#800000',
      },
    },
    {
      types: ['string'],
      languages: ['yaml', 'yml'],
      style: {
        color: '#0451A5',
      },
    },
    {
      types: ['bold'],
      style: {
        fontWeight: 'bold',
      },
    },
    {
      types: ['italic'],
      style: {
        fontStyle: 'italic',
      },
    },
  ],
};

export default vsCodeLightModern;
