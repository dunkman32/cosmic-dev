import { useRef, useState, type FormEvent, type ReactElement } from 'react';
import Image from 'next/image';
import emailjs from '@emailjs/browser';
import type ReCAPTCHA from 'react-google-recaptcha';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import Layout from '@src/components/layout';
import Planet from '@src/components/space/planet';
import { Input } from '@src/components/ui/input';
import { Textarea } from '@src/components/ui/textarea';
import { Button } from '@src/components/ui/button';
import Reveal, { EASE_OUT } from '@src/components/ui/reveal';
import GoogleCaptcha from '@src/components/shared/google-captcha';
import rocket from '@src/components/shared/images/brand/rocket.svg';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const LABELS: Record<Status, string> = {
  idle: 'Send',
  sending: 'Sending...',
  sent: 'Sent',
  failed: 'Send',
};

const ContactUs = () => {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [verified, setVerified] = useState(false);
  const [status, setStatus] = useState<Status>('idle');

  const sendEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    emailjs
      .sendForm('service_qta621b', 'template_t6vqt4r', form, { publicKey: 'R5GAmwsVgY_j_GplZ' })
      .then(
        () => {
          form.reset();
          recaptchaRef.current?.reset();
          setVerified(false);
          setStatus('sent');
        },
        () => setStatus('failed'),
      );
  };

  const onCaptcha = (value: string | null) => {
    setVerified(Boolean(value));
    if (value) setStatus('idle');
  };

  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 pt-36 pb-12 md:grid-cols-2 md:pt-44">
      <div className="relative">
        <motion.h1
          initial={{ opacity: 0, y: 50, filter: 'blur(14px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.1, ease: EASE_OUT }}
          className="font-display text-[clamp(3.5rem,10vw,7.5rem)] leading-[0.92] font-bold tracking-tighter"
        >
          Contact <span className="text-gradient">us</span>
        </motion.h1>

        <div aria-hidden className="relative mt-16 hidden aspect-square w-80 md:block">
          <Planet
            size="10rem"
            colors={['#efd2ff', '#a13cf0', '#22083f']}
            ring="#ffb47a"
            tilt={-18}
            bands
            className="absolute top-1/2 left-1/2 -translate-1/2"
          />
          <div
            className="absolute inset-0 rounded-full border border-dashed border-white/15"
            style={{ animation: 'orbit 14s linear infinite' }}
          >
            <Image
              src={rocket}
              alt=""
              className="absolute -top-8 left-1/2 w-16 -translate-x-1/2 rotate-45"
            />
          </div>
        </div>
      </div>

      <Reveal>
        <form
          onSubmit={sendEmail}
          className="glass flex flex-col gap-4 rounded-[2rem] p-4 sm:p-6 md:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Input required type="text" name="subject" placeholder="Subject" aria-label="Subject" />
            <Input required type="email" name="user_email" placeholder="Email" aria-label="Email" />
          </div>
          <Textarea
            required
            name="message"
            placeholder="Type your message here."
            aria-label="Message"
          />
          <GoogleCaptcha recaptchaRef={recaptchaRef} onChange={onCaptcha} />
          <Button type="submit" size="lg" disabled={!verified || status === 'sending'}>
            {LABELS[status]}
            <Send className="size-4" />
          </Button>
          <p role="status" className="min-h-5 text-center text-sm text-sun">
            {status === 'failed' && 'Failed. Try again.'}
          </p>
        </form>
      </Reveal>
    </section>
  );
};

ContactUs.getLayout = (page: ReactElement) => <Layout>{page}</Layout>;

export default ContactUs;
