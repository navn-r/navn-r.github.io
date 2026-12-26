const now = new Date()
const uptime = now.getTime() - Date.parse('2001-10-16')
const years = Math.floor(uptime / 31_557_600_000)
const months = Math.floor(uptime / 2_629_800_000 - years * 12)
const days = Math.floor(uptime / 86_400_000 - years * 365.25 - months * 30.4167)

const loaded = `
                      .ohhs+:\`                     navn.me
                       \`/mMMMmy/.                  ---------------------------
                          /NMMMMMd+\`               OS: Linux + Mac
                           oMMMMMMMMy.             Host: Navinn Ravindaran
                 \`:/osyhdmNMMMMMMMMMMN-            Kernel: ${now.getHours()}.${now.getMinutes()}
             -ohNMMMMMMMMMMMMMMMMMMMMMN.           Uptime: ${years} years, ${months} months, ${days} days
          -sNMMMMMmhhyyyhmMMMMMMMMMMMMMh           Packages: 2001 (dpkg)
        :dMMMNy+.          -+dMMMMMMMMMM.          Shell: zsh
      -dMMMd/                 -hMMMMMMMM+ +yy/     Resolution: 3840x2160, 3840x2160
     oMMMd:                     /MMMMMMMmmMMMMm-   Editor: vscode
    yMMMo                        +MMMMMMMMMMMMMN\`  Font: Fira Code Retina
   yMMM/             -hds  +yo\`   NMMMMMMMMMMMMM/  CPU: AMD Ryzen 9 3900X (24) @ 3.800GHz
  +MMM+       .+.    -mNy \`NMM:   NMMMMMMMMMMMMM+  GPU: AMD Radeon RX 9070 XT 16GB
 \`NMMd       +MMd           .\`    NMMMMMMMMMMMMM.  Memory: 22147MiB / 32098MiB
 +MMM:      /MMMM:                :sdMMMMMMMMMMy
 dMm+       mMMMMm\`                  \`MMMMMMMMd\`   Made with ♥
 h:         MMMMMMm.                 oMMMMMMMd\`
            NMMMMMMMy-             .yMMMMMMMo
            yMMMMMMMMMmy+-.\` \`\`-/smMMMMMMMy.
            .MMMMMMMMMMMMMMMMMMMMMMMMMMmo\`
             /MMMMMMMMMMMMMMMMMMMMMNh+.
              /MMMMMMMMMMMMMNdys+:\`
               -dMMMMMMMMMd.
                 -odMMMMMMM+
                    \`/sdMMMMmo.
                         .:+oyyo.
`

window.addEventListener('load', () => console.log(loaded), { once: true })
