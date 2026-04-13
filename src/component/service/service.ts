import { AssetsContainer } from "../../assets/assets";
const {
  Installation,
  fixingPipe,
  lineConst,
  GeneralPumbing,
  DrainCleaning,
  Maintenance,
  plumbingLogo,
  MaintanenceLogo,
  fixingLogo,
  generalLogo,
  conLogo,
  cleanLogo,
} = AssetsContainer();

export const Providedservices = [
  {
    image: Installation,
    name: "Plumbing Installation",
    logo: plumbingLogo,
    content:
      "Lorem ipsum dolor sit amet consectetur. Ultricies a libero mattis leo hendrerit nibh dolor. Condimentum neque in ipsum laoreet ac. Morbi suspendisse.",
    isSelected: true,
  },
  {
    image: GeneralPumbing,
    name: "General Plumbing",
    logo: generalLogo,
    content:
      "Lorem ipsum dolor sit amet consectetur. Ultricies a libero mattis leo hendrerit nibh dolor. Condimentum neque in ipsum laoreet ac. Morbi suspendisse.",
  },
  {
    image: Maintenance,
    name: "Plumbing Maintanence ",
    logo: MaintanenceLogo,
    content:
      "Lorem ipsum dolor sit amet consectetur. Ultricies a libero mattis leo hendrerit nibh dolor. Condimentum neque in ipsum laoreet ac. Morbi suspendisse.",
  },
  {
    image: fixingPipe,
    name: "Fixing Pipes",
    logo: fixingLogo,
    content:
      "Lorem ipsum dolor sit amet consectetur. Ultricies a libero mattis leo hendrerit nibh dolor. Condimentum neque in ipsum laoreet ac. Morbi suspendisse.",
  },
  {
    image: lineConst,
    name: "Plumbing Line Consultation",
    logo: conLogo,
    content:
      "Lorem ipsum dolor sit amet consectetur. Ultricies a libero mattis leo hendrerit nibh dolor. Condimentum neque in ipsum laoreet ac. Morbi suspendisse.",
  },
  {
    image: DrainCleaning,
    name: "Drain Cleaning",
    logo: cleanLogo,
    content:
      "Lorem ipsum dolor sit amet consectetur. Ultricies a libero mattis leo hendrerit nibh dolor. Condimentum neque in ipsum laoreet ac. Morbi suspendisse.",
  },
];
