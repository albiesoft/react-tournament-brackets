/** @type { import('@storybook/react-vite').Preview } */
import 'minireset.css/minireset.min.css';

const preview = {
  parameters: {
    tags: ['autodocs'],
    backgrounds: {
      default: 'primary',
      values: [
        {
          name: 'primary',
          value: '#11121B',
        },
      ],
    },

    docs: {
      codePanel: true,
    },
  },
};

export default preview;
