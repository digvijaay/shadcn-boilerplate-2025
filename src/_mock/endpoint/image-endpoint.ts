export const imageEndpoint = {
  root: {
    logo: '/images/logo.png',
  },
  user: {
    avatar: {
      default: '/images/avatar-default.png',
      alice: '/images/avatar-alice.png',
      bob: '/images/avatar-bob.png',
    },
  },
  home: {
    banner: '/images/home/home-banner.png',
    about: '/images/home/home-about.png',
    OFFERINGS: '/images/home/home-offerings.png',
    fxBox: '/images/home/home-fxbox.png',
  },
};

export type ImageEndpoint = typeof imageEndpoint;
