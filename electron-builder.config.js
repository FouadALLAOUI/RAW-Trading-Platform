module.exports = {
  appId: "com.nextappexe.desktop",
  productName: "NextAppExe",
  directories: {
    output: "release",
    buildResources: "assets",
  },
  extraResources: [
    {
      from: ".next/standalone",
      to: "standalone",
    },
    {
      from: ".next/static",
      to: "standalone/.next/static",
    },
  ],
  asar: true,
  win: {
    target: [
      {
        target: "nsis",
        arch: ["x64"],
      },
    ],
    artifactName: "NextAppExe-${version}-Setup.${ext}",
  },
  nsis: {
    oneClick: false,
    allowToChangeInstallationDirectory: true,
  },
};
