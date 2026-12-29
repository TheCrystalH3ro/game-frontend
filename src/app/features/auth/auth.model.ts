export interface AuthPageMeta
{
  subtitleKey: string;
  switchTextKey: string;
  switchLinkTextKey: string;
  switchLinkPath: string;
}

export function isAuthPageMeta(component: unknown) : component is AuthPageMeta
{
  return (
    !!component &&
    typeof component === 'object' &&
    'subtitleKey' in component &&
    'switchTextKey' in component &&
    'switchLinkTextKey' in component &&
    'switchLinkPath' in component
  );
}
