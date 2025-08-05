import { ComputedOptionsType, OptionsType } from './types';

export const defaultStyle: OptionsType = {
  width: 300,
  boxHeight: 110,
  canvasPadding: 25,
  spaceBetweenColumns: 50,
  spaceBetweenRows: 50,
  connectorColor: 'rgb(47, 54, 72)',
  connectorColorHighlight: '#DDD',
  roundHeader: {
    isShown: true,
    height: 40,
    marginBottom: 25,
    fontSize: 16,
    fontColor: 'white',
    backgroundColor: 'rgb(47, 54, 72)',
    fontFamily: '"Roboto", "Arial", "Helvetica", "sans-serif"',
    roundTextGenerator: undefined,
  },
  roundSeparatorWidth: 24,
  lineInfo: {
    separation: -13,
    homeVisitorSpread: 0.5,
  },
  horizontalOffset: 13,
  wonBywalkOverText: 'WO',
  lostByNoShowText: 'NS',
};

export const getCalculatedStyles = (
  style = defaultStyle
): ComputedOptionsType => {
  // Defaults
  const {
    boxHeight = defaultStyle.boxHeight,
    width = defaultStyle.width,
    spaceBetweenColumns = defaultStyle.spaceBetweenColumns,
    spaceBetweenRows = defaultStyle.spaceBetweenRows,
  } = style;
  const columnWidth = (width as number) + (spaceBetweenColumns as number);
  const rowHeight = (boxHeight as number) + (spaceBetweenRows as number);

  return { ...style, rowHeight, columnWidth };
};
