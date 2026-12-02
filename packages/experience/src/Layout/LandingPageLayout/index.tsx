import { type ConsentInfoResponse } from '@logto/schemas';
import classNames from 'classnames';
import type { TFuncKey } from 'i18next';
import type { ReactNode } from 'react';
import { useContext } from 'react';

import PageContext from '@/Providers/PageContextProvider/PageContext';
import BrandingHeader from '@/components/BrandingHeader';
import { isDevFeaturesEnabled } from '@/constants/env';
import { getBrandingLogoUrl } from '@/shared/utils/logo';
import { layoutClassNames } from '@/utils/consts';

import FirstScreenLayout from '../FirstScreenLayout';

import styles from './index.module.scss';

type ThirdPartyBranding = ConsentInfoResponse['application']['branding'];

type Props = {
  readonly children: ReactNode;
  readonly title: TFuncKey;
  readonly titleInterpolation?: Record<string, unknown>;
  readonly thirdPartyBranding?: ThirdPartyBranding;
};

const LandingPageLayout = ({ children, title, titleInterpolation, thirdPartyBranding }: Props) => {
  const { experienceSettings, theme } = useContext(PageContext);

  if (!experienceSettings) {
    return null;
  }

  const {
    color: { isDarkModeEnabled },
    branding,
  } = experienceSettings;

  // Unified sign-in experience: keep the responsive brand-and-form layout together for release.
  const isSplitLayoutEnabled =
    isDevFeaturesEnabled &&
    (title === 'description.sign_in_to_your_account' ||
      title === 'description.create_your_account');

  return (
    <FirstScreenLayout
      pageMeta={{ titleKey: title, titleKeyInterpolation: titleInterpolation }}
      className={classNames(
        isSplitLayoutEnabled && [styles.splitLayout, layoutClassNames.splitLayout]
      )}
    >
      <BrandingHeader
        className={classNames(styles.header, layoutClassNames.brandingHeader)}
        headline={title}
        headlineInterpolation={titleInterpolation}
        isSplitLayout={isSplitLayoutEnabled}
        description={isSplitLayoutEnabled ? 'description.unified_account' : undefined}
        logo={getBrandingLogoUrl({ theme, branding, isDarkModeEnabled })}
        thirdPartyLogo={
          thirdPartyBranding &&
          getBrandingLogoUrl({ theme, branding: thirdPartyBranding, isDarkModeEnabled })
        }
      />
      {isSplitLayoutEnabled ? <div className={styles.form}>{children}</div> : children}
    </FirstScreenLayout>
  );
};

export default LandingPageLayout;
