import type { RefObject } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';

const SITE_KEY = '6LdqwB8qAAAAAMvrk-JCMhu9iBZ24ZaCPnXcPcFR';

const GoogleCaptcha = ({
  onChange,
  recaptchaRef,
}: {
  onChange: (value: string | null) => void;
  recaptchaRef: RefObject<ReCAPTCHA | null>;
}) => {
  return (
    <ReCAPTCHA
      ref={recaptchaRef}
      sitekey={SITE_KEY}
      theme="dark"
      onChange={onChange}
      onExpired={() => onChange(null)}
    />
  );
};

export default GoogleCaptcha;
