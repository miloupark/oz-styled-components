import { css } from "styled-components";

// flex
export const flexCenter = css`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const flexBetween = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const flexColumn = css`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const flexWrap = css`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
`;

// thumbnail
export const thumbnail = css`
  width: 300px;
  min-height: 225px;
  border-radius: 10px;
  margin-bottom: 3px;
`;

// text
export const txtSm = css`
  font-size: ${({ theme }) => theme.fontSize.sm};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
`;

export const txtBase = css`
  font-size: ${({ theme }) => theme.fontSize.sm};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
`;

export const txtTitle = css`
  font-size: ${({ theme }) => theme.fontSize.title};
  font-weight: ${({ theme }) => theme.fontWeight.bold};
`;

export const txtDesc = css`
  font-size: ${({ theme }) => theme.fontSize.xsm};
  color: ${({ theme }) => theme.colors.gray};
`;

// Status Badge
export const txtStatus = css`
  font-size: ${({ theme }) => theme.fontSize.xsm};
  color: ${({ theme }) => theme.colors.yellow};
  border: 1px solid ${({ theme }) => theme.colors.yellow};
  padding: 4px 5px;
  border-radius: ${({ theme }) => theme.radius.sm};
`;
