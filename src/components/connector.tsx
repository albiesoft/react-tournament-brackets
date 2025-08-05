import React from 'react';
import useMatchHighlightContext from '../hooks/use-match-highlight';
import { getCalculatedStyles } from '../settings';

const Connector = ({
  bracketSnippet,
  previousBottomMatchPosition = null,
  previousTopMatchPosition = null,
  currentMatchPosition,
  style,
}: any) => {
  const {
    boxHeight,
    connectorColor,
    roundHeader,
    roundSeparatorWidth,
    lineInfo,
    horizontalOffset = 0,
    connectorColorHighlight,
    width,
  } = getCalculatedStyles(style);

  const pathInfo = multiplier => {
    const middlePointOfMatchComponent = (boxHeight as number) / 2;
    const previousMatch: any =
      multiplier > 0 ? previousBottomMatchPosition : previousTopMatchPosition;
    const startPoint = `${
      currentMatchPosition.x - horizontalOffset - (lineInfo?.separation ?? 0)
    } ${
      currentMatchPosition.y +
      (lineInfo?.homeVisitorSpread ?? 0) * multiplier +
      middlePointOfMatchComponent +
      (!!roundHeader?.isShown
        ? (roundHeader?.height ?? 0) + (roundHeader?.marginBottom ?? 0)
        : 0)
    }`;
    const horizontalWidthLeft =
      currentMatchPosition.x -
      (roundSeparatorWidth ?? 0) / 2 -
      horizontalOffset;
    const isPreviousMatchOnSameYLevel =
      Math.abs(currentMatchPosition.y - (previousMatch?.y ?? 0)) < 1;

    const verticalHeight =
      (previousMatch?.y ?? 0) +
      middlePointOfMatchComponent +
      (!!roundHeader?.isShown
        ? (roundHeader?.height ?? 0) + (roundHeader?.marginBottom ?? 0)
        : 0);
    const horizontalWidthRight = previousMatch.x + width;

    if (isPreviousMatchOnSameYLevel) {
      return [`M${startPoint}`, `H${horizontalWidthRight}`];
    }

    return [
      `M${startPoint}`,
      `H${horizontalWidthLeft}`,
      `V${verticalHeight}`,
      `H${horizontalWidthRight}`,
    ];
  };

  const { topHighlighted, bottomHighlighted } = useMatchHighlightContext({
    bracketSnippet,
  });

  const { x, y } = currentMatchPosition;
  return (
    <>
      {previousTopMatchPosition && (
        <path
          d={pathInfo(-1).join(' ')}
          id={`connector-${x}-${y}-${-1}`}
          fill="transparent"
          stroke={topHighlighted ? connectorColorHighlight : connectorColor}
        />
      )}
      {previousBottomMatchPosition && (
        <path
          d={pathInfo(1).join(' ')}
          id={`connector-${x}-${y}-${1}`}
          fill="transparent"
          stroke={bottomHighlighted ? connectorColorHighlight : connectorColor}
        />
      )}

      {topHighlighted && <use href={`connector-${x}-${y}-${-1}`} />}
      {bottomHighlighted && <use href={`connector-${x}-${y}-${1}`} />}
    </>
  );
};
export default Connector;
