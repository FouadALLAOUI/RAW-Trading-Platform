module.exports = {
  appId: "com.nextappexe.desktop",
  productName: "NextAppExe",
  directories: {
    output: "release",
    buildResources: "assets",
  },
  extraResources: [
    {
      from: "out",
      to: "renderer",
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
