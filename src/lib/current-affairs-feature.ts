/** Fail-closed interpretation of the Current Affairs owner feature-control row. */
export function currentAffairsFeatureEnabled(row: { enabled: boolean } | undefined): boolean {
  return row?.enabled === true;
}
