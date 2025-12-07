export const getBaseHandler = (): Record<string, Function> => {
  return {
    // -----道路-----
    5: (blockPosition: Position) => true,
    // ------墙------
    1: (blockPosition: Position) => false,
    2: (blockPosition: Position) => false,
    6: (blockPosition: Position) => false,
  };
};
