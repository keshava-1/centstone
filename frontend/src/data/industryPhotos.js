import heroTeam from '@/assets/photos/hero-team.jpg';

import itHero from '@/assets/industries/information-technology/lq1t-8ms5py.webp';
import itExpertise from '@/assets/industries/information-technology/ytwxplo5haa.webp';
import itDelivery from '@/assets/industries/information-technology/1367269.webp';

import hcHero from '@/assets/industries/healthcare/tl447mekwuq.webp';
import hcExpertise from '@/assets/industries/healthcare/5214955.webp';
import hcDelivery from '@/assets/industries/healthcare/5327584.webp';

import psHero from '@/assets/industries/pharma-scientific/pwckf7l4-no.webp';
import psExpertise from '@/assets/industries/pharma-scientific/bygtytegjbo.webp';
import psDelivery from '@/assets/industries/pharma-scientific/2422277.webp';

import engHero from '@/assets/industries/engineering/veomkbduizs.webp';
import engExpertise from '@/assets/industries/engineering/x-ghf9ljrvg.webp';
import engDelivery from '@/assets/industries/engineering/64yrpkiguae.webp';

import finHero from '@/assets/industries/finance/igur1ix0mqm.webp';
import finExpertise from '@/assets/industries/finance/cw4lltavu80.webp';
import finDelivery from '@/assets/industries/finance/ua-agenjmi4-1.webp';

import execHero from '@/assets/industries/executive-staffing/4344617.webp';
import execExpertise from '@/assets/industries/executive-staffing/4344878.webp';
import execDelivery from '@/assets/industries/executive-staffing/5439153.webp';

import aeroHero from '@/assets/industries/aerospace/1sk5y2mk79q.webp';
import aeroExpertise from '@/assets/industries/aerospace/5255172.webp';
import aeroDelivery from '@/assets/industries/aerospace/1181376.webp';

import mfgHero from '@/assets/industries/manufacturing/ovwukv1btxk.webp';
import mfgExpertise from '@/assets/industries/manufacturing/omrpeqlz6po.webp';
import mfgDelivery from '@/assets/industries/manufacturing/df7erzy97sg.webp';

import fedHero from '@/assets/industries/federal-state/qfsqfsmfzka.webp';
import fedExpertise from '@/assets/industries/federal-state/vd3gizi8cbu.webp';
import fedDelivery from '@/assets/industries/federal-state/5bibtwxbtwk.webp';

export const HERO_PHOTO = {
  src: heroTeam,
  alt: 'Professionals collaborating around a warm wooden conference table in a bright modern office',
};

export const INDUSTRY_GALLERY = {
  'information-technology': [
    {
      src: itHero,
      alt: 'Two technology professionals discussing a project at a sunlit office table overlooking city buildings',
    },
    {
      src: itExpertise,
      alt: 'Three team members reviewing software architecture together on a laptop',
    },
    {
      src: itDelivery,
      alt: 'Two IT and business leaders standing in a bright modern office',
    },
  ],
  healthcare: [
    {
      src: hcHero,
      alt: 'Clinician in a white lab coat speaking warmly with a patient in a medical office',
    },
    {
      src: hcExpertise,
      alt: 'Healthcare specialist with stethoscope and clipboard adjusting her glasses in a bright clinic',
    },
    {
      src: hcDelivery,
      alt: 'Clinician using a stethoscope during a patient check-up in a sunlit examination room',
    },
  ],
  'pharma-scientific': [
    {
      src: psHero,
      alt: 'Close-up of a precision pipette dispensing into a laboratory microplate',
    },
    {
      src: psExpertise,
      alt: 'Pharmacist inspecting labelled medication boxes on shelves in a clinical pharmacy',
    },
    {
      src: psDelivery,
      alt: 'Research and operations team members collaborating with laptops in a bright workspace',
    },
  ],
  engineering: [
    {
      src: engHero,
      alt: 'Two field engineers in safety helmets reviewing site plans outdoors',
    },
    {
      src: engExpertise,
      alt: 'Aerial view of civil engineers inspecting rebar and conduit layout on a construction site',
    },
    {
      src: engDelivery,
      alt: 'Software and systems engineer working at a dual-monitor workstation',
    },
  ],
  finance: [
    {
      src: finHero,
      alt: 'Corporate finance team applauding a presenter during a boardroom meeting',
    },
    {
      src: finExpertise,
      alt: 'Two analysts reviewing financial models and data together at a workstation',
    },
    {
      src: finDelivery,
      alt: 'Finance executive looking up at glass financial district towers',
    },
  ],
  'executive-staffing': [
    {
      src: execHero,
      alt: 'Executive leadership team interviewing a senior candidate around a conference table',
    },
    {
      src: execExpertise,
      alt: 'Senior executive candidate speaking with interviewers in a bright boardroom',
    },
    {
      src: execDelivery,
      alt: 'Two executives shaking hands beside a sunlit office window',
    },
  ],
  aerospace: [
    {
      src: aeroHero,
      alt: 'Two aerospace engineers reviewing technical turbine blueprints and a mechanical component',
    },
    {
      src: aeroExpertise,
      alt: 'Aerospace specialist in a white flight suit and helmet inside a testing facility',
    },
    {
      src: aeroDelivery,
      alt: 'Programme team collaborating around a laptop in front of a whiteboard workflow',
    },
  ],
  manufacturing: [
    {
      src: mfgHero,
      alt: 'Manufacturing engineer standing on a clean automotive assembly floor',
    },
    {
      src: mfgExpertise,
      alt: 'Engineer wearing safety glasses operating precision machinery in a manufacturing lab',
    },
    {
      src: mfgDelivery,
      alt: 'Plant supervisor in high-visibility vest reviewing production schematics with a colleague',
    },
  ],
  'federal-state': [
    {
      src: fedHero,
      alt: 'Public-sector hiring manager and candidate shaking hands across an office desk',
    },
    {
      src: fedExpertise,
      alt: 'Government project team members smiling during a meeting in a glass-walled office',
    },
    {
      src: fedDelivery,
      alt: 'Public-sector specialist looking out over a city skyline from an office window',
    },
  ],
};

export const INDUSTRY_PHOTOS = {
  'information-technology': INDUSTRY_GALLERY['information-technology'][0],
  it: INDUSTRY_GALLERY['information-technology'][0],
  healthcare: INDUSTRY_GALLERY.healthcare[0],
  'pharma-scientific': INDUSTRY_GALLERY['pharma-scientific'][0],
  engineering: INDUSTRY_GALLERY.engineering[0],
  finance: INDUSTRY_GALLERY.finance[0],
  'executive-staffing': INDUSTRY_GALLERY['executive-staffing'][0],
  aerospace: INDUSTRY_GALLERY.aerospace[0],
  manufacturing: INDUSTRY_GALLERY.manufacturing[0],
  'federal-state': INDUSTRY_GALLERY['federal-state'][0],
};
