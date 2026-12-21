// The same destinations appear in the library, suggested path and related reading.
export const steps = [
  { key: 'enigma', to: '/stories/enigma' },
  { key: 'encryption', to: '/concepts/encryption' },
  { key: 'learn', to: '/learn' }
] as const

export const sources = [
  { name: 'International Spy Museum · Enigma Machine', url: 'https://www.spymuseum.org/exhibition-experiences/about-the-collection/collection-highlights/enigma-machine-3/' },
  { name: 'Museum for Communication Frankfurt · Encryption in the Second World War', url: 'https://artsandculture.google.com/story/SAUB4IzP-w7ILw' },
  { name: 'Polish Foreign Intelligence Agency · Enigma decryption', url: 'https://aw.gov.pl/en/history/enigma-decryption/183%2CEnigma-decryption.html' },
  { name: 'Imperial War Museums · Code Breaking at Bletchley Park', url: 'https://memorials.iwm.org.uk/memorial/99227' }
]

export const discovery = {
  en: {
    path: 'Learning path', collection: 'The world of secret messages',
    intro: 'Follow the story into the science, or open any article that catches your eye.',
    read: 'Read the story', more: 'Keep exploring', references: 'Sources', pathLink: 'View the learning path',
    enigma: {
      kind: 'History · World War II', title: 'The machine that kept Germany’s secrets',
      teaser: 'Two people hear the same radio message. Only one can read it. Meet Enigma.',
      opening: 'Imagine listening to a radio during World War II. You have a pencil, a sheet of paper and a good ear for Morse code. You catch every letter of a German transmission. You check your notes twice.',
      question: 'You heard the whole message. Why don’t you know what it says?',
      sections: [
        { heading: 'A keyboard that answered in lights', paragraphs: [
          'Before the signal went out over the radio, someone had already changed the message. One machine used for this work was called Enigma.',
          'Open its wooden case and you would find a keyboard. Above it sat rows of little lamps marked with letters. Press a key and a lamp would light up. Another operator could write down the glowing letter for transmission.',
          'Here’s the curious part. Press the same key again and a different lamp could light up. Inside, wheels called rotors moved as the operator typed, changing the path electricity took through the machine.'
        ] },
        { heading: 'The person at the other end', paragraphs: [
          'Picture a second desk, far from the first. The receiving operator had an Enigma machine too. With the matching setup and starting position, typing the transmitted letters made the lamps spell out the original message.',
          'Now go back to your pencil and paper. You copied exactly what the receiving operator heard. The difference was what the two operators already knew before the first signal crossed the air.'
        ] },
        { heading: 'The story began before the war', paragraphs: [
          'In the early 1930s, Polish mathematician Marian Rejewski made a breakthrough in understanding the German military machine. He worked alongside Jerzy Różycki and Henryk Zygalski. In July 1939, Poland shared its discoveries with Britain and France.',
          'During the war, thousands of people worked at Bletchley Park in Britain. Alan Turing and Gordon Welchman helped develop an electromechanical machine called the Bombe. It was one part of a much larger effort to read encrypted traffic.',
          'It’s easy to remember the name of one machine or one mathematician. Think, too, of the person who listened long enough to get every letter right. That page of apparently meaningless letters was where the work began.'
        ] },
        { heading: 'From a radio to your phone', paragraphs: [
          'Today a message from Phnom Penh to Kampot can travel through equipment neither friend owns. The tools have changed, but the question is familiar. How can two people share a message without sharing its meaning with everyone along the way?'
        ] }
      ]
    },
    encryption: {
      kind: 'Concept · Cryptography', title: 'What is encryption?',
      teaser: 'Follow a birthday surprise from one phone to another.',
      opening: 'Sophea is planning a birthday surprise in Kampot. She sends her brother a message from Phnom Penh. “Pick up the cake at five.” A moment later her brother reads those same words.',
      question: 'What did the message look like between their phones?',
      sections: [
        { heading: 'One message, two forms', paragraphs: [
          'In an end-to-end encrypted chat, Sophea’s phone turns her words into data that looks meaningless to anyone without the right key. This change is called encryption.',
          'The original words are the plaintext. The protected form is the ciphertext. Her brother’s phone uses the appropriate key to recover the words. That step is decryption.'
        ] },
        { heading: 'What does a key do?', paragraphs: [
          'Imagine two identical padlocks that open with different keys. Knowing how this kind of lock works doesn’t give you the key to a particular lock.',
          'In a computer, a key is data that helps determine how a message is transformed. Modern encryption methods can be described publicly while the keys needed to read private messages stay secret.'
        ] },
        { heading: 'The surprise is still at risk', paragraphs: [
          'Her brother leaves his phone on the kitchen table. The screen lights up. Mum sees “Pick up the cake at five.”',
          'Encryption protected the message on its journey. Once the phone displayed the words, anyone looking at the screen could read them. When you think about privacy, it helps to ask where the protection begins and ends.'
        ] }
      ]
    },
    learn: { kind: 'Experiment', teaser: 'Swap a key and watch the symbols change.' },
    diagram: ['Original words', 'Encrypted data', 'Original words'],
    caption: 'A simplified illustration. The dots stand for encrypted data.'
  },
  km: {
    path: 'លំដាប់សិក្សា', collection: 'ពិភពនៃសារសម្ងាត់',
    intro: 'អានរឿង រួចស្វែងយល់ពីវិទ្យាសាស្ត្រនៅពីក្រោយរឿងនោះ ឬជ្រើសអានអត្ថបទណាដែលអ្នកចាប់អារម្មណ៍ក៏បាន។',
    read: 'អានរឿង', more: 'ស្វែងយល់បន្ថែម', references: 'ប្រភពឯកសារ', pathLink: 'មើលលំដាប់សិក្សា',
    enigma: {
      kind: 'ប្រវត្តិសាស្ត្រ · សង្គ្រាមលោកលើកទីពីរ', title: 'ម៉ាស៊ីនដែលរក្សាការសម្ងាត់របស់អាល្លឺម៉ង់',
      teaser: 'មនុស្សពីរនាក់ឮសារតែមួយតាមវិទ្យុ តែមានតែម្នាក់គត់ដែលយល់។ តោះមកស្គាល់ម៉ាស៊ីន Enigma។',
      opening: 'ស្រមៃថាអ្នកកំពុងស្ដាប់វិទ្យុក្នុងសម័យសង្គ្រាមលោកលើកទីពីរ។ អ្នកមានខ្មៅដៃមួយដើម ក្រដាសមួយសន្លឹក ហើយចេះស្ដាប់កូដម៉ូសយ៉ាងស្ទាត់។ អ្នកកត់ត្រាសារដែលអាល្លឺម៉ង់ផ្សាយតាមវិទ្យុបានគ្រប់តួអក្សរ។ អ្នកផ្ទៀងមើលម្ដងហើយម្ដងទៀត។',
      question: 'ឮគ្រប់តួអក្សរហើយ ហេតុអ្វីនៅតែមិនយល់ថាសារនោះនិយាយពីអ្វី?',
      sections: [
        { heading: 'ចុចអក្សរមួយ ភ្លើងមួយក៏ភ្លឺឡើង', paragraphs: [
          'មុននឹងផ្សាយតាមវិទ្យុ មានគេបម្លែងសារនោះរួចទៅហើយ។ ម៉ាស៊ីនមួយដែលគេប្រើសម្រាប់ការងារនេះមានឈ្មោះថា អេនីហ្គម៉ា (Enigma)។',
          'ពេលបើកប្រអប់ឈើ អ្នកនឹងឃើញក្ដារចុចមួយ។ ខាងលើមានអំពូលតូចៗតម្រៀបជាជួរ ហើយអំពូលនីមួយៗមានសម្គាល់អក្សរមួយតួ។ ពេលចុចគ្រាប់ចុចមួយ អំពូលមួយក៏ភ្លឺឡើង។ អ្នករួមការងារអាចកត់អក្សរដែលភ្លឺនោះទុកសម្រាប់ផ្ញើចេញ។',
          'ត្រង់នេះគួរឱ្យចាប់អារម្មណ៍ណាស់។ ចុចគ្រាប់ចុចដដែលម្ដងទៀត អំពូលផ្សេងអាចភ្លឺឡើង។ នៅខាងក្នុងមានកង់វិលដែលគេហៅថា រ៉ូទ័រ។ ពេលគេវាយអក្សរ កង់ទាំងនោះរំកិល ហើយផ្លូវដែលចរន្តអគ្គិសនីឆ្លងកាត់ក៏ប្រែប្រួលទៅតាមនោះ។'
        ] },
        { heading: 'នៅឯអ្នកទទួលសារ', paragraphs: [
          'ស្រមៃថាមានតុមួយទៀតនៅឆ្ងាយពីទីនោះ។ អ្នកទទួលសារក៏មានម៉ាស៊ីន Enigma មួយដែរ។ បើកំណត់ម៉ាស៊ីន និងទីតាំងចាប់ផ្ដើមឱ្យត្រូវគ្នា ពេលវាយអក្សរដែលទទួលបាន អំពូលនឹងបង្ហាញអក្សរនៃសារដើមម្ដងមួយតួ។',
          'ឥឡូវងាកមកមើលក្រដាសរបស់អ្នកវិញ។ អ្វីដែលអ្នកកត់ទុកដូចគ្នាបេះបិទនឹងអ្វីដែលអ្នកទទួលបានឮ។ ចំណុចខុសគ្នាគឺអ្វីដែលអ្នកផ្ញើនិងអ្នកទទួលបានដឹងជាមុន តាំងពីមុនពេលផ្សាយសារម្ល៉េះ។'
        ] },
        { heading: 'រឿងនេះចាប់ផ្ដើមតាំងពីមុនសង្គ្រាម', paragraphs: [
          'នៅដើមទសវត្សរ៍ឆ្នាំ ១៩៣០ គណិតវិទូជនជាតិប៉ូឡូញ Marian Rejewski បានរកឃើញចំណុចសំខាន់មួយដែលជួយឱ្យយល់ពីម៉ាស៊ីនរបស់កងទ័ពអាល្លឺម៉ង់។ លោកបានធ្វើការជាមួយ Jerzy Różycki និង Henryk Zygalski។ នៅខែកក្កដា ឆ្នាំ ១៩៣៩ ប៉ូឡូញបានចែករំលែករបកគំហើញទាំងនេះជាមួយអង់គ្លេស និងបារាំង។',
          'ក្នុងពេលមានសង្គ្រាម មនុស្សរាប់ពាន់នាក់បានធ្វើការនៅ Bletchley Park ក្នុងប្រទេសអង់គ្លេស។ អាឡាន ធួរីង (Alan Turing) និង Gordon Welchman បានរួមចំណែកបង្កើតម៉ាស៊ីនអេឡិចត្រូមេកានិចមួយឈ្មោះ Bombe។ នេះជាផ្នែកមួយនៃកិច្ចខិតខំប្រឹងប្រែងរបស់មនុស្សជាច្រើនក្នុងការអានសារសម្ងាត់។',
          'យើងងាយចាំឈ្មោះម៉ាស៊ីន ឬឈ្មោះគណិតវិទូម្នាក់។ តែកុំភ្លេចអ្នកដែលអង្គុយស្ដាប់យ៉ាងផ្ចិតផ្ចង់ ដើម្បីកត់អក្សរឱ្យបានត្រឹមត្រូវគ្រប់តួ។ ការងារទាំងនេះចាប់ផ្ដើមពីក្រដាសមួយសន្លឹកដែលពោរពេញដោយអក្សរមើលទៅដូចជាគ្មានន័យ។'
        ] },
        { heading: 'ពីវិទ្យុមកទូរសព្ទរបស់អ្នក', paragraphs: [
          'សព្វថ្ងៃ សារពីភ្នំពេញទៅកំពតអាចឆ្លងកាត់ឧបករណ៍ដែលមិនមែនជារបស់អ្នកផ្ញើ ឬអ្នកទទួល។ ទោះឧបករណ៍បានផ្លាស់ប្ដូរ ក៏សំណួរដដែលនៅតែមាន។ តើមនុស្សពីរនាក់អាចផ្ញើសារទៅវិញទៅមកដោយមិនឱ្យអ្នកដទៃនៅតាមផ្លូវដឹងអត្ថន័យរបស់វាបានយ៉ាងដូចម្ដេច?'
        ] }
      ]
    },
    encryption: {
      kind: 'គោលគំនិត · គ្រីបតូក្រាហ្វី', title: 'តើការបម្លែងសារជាកូដសម្ងាត់ជាអ្វី?',
      teaser: 'តាមដានអាថ៌កំបាំងថ្ងៃខួបកំណើតពីទូរសព្ទមួយទៅទូរសព្ទមួយទៀត។',
      opening: 'សុភាចង់ធ្វើឱ្យម៉ាក់ភ្ញាក់ផ្អើលនៅថ្ងៃខួបកំណើតនៅកំពត។ ពីភ្នំពេញ សុភាផ្ញើសារទៅប្អូនប្រុសថា «ទៅយកនំម៉ោងប្រាំណា៎»។ មួយសន្ទុះក្រោយមក ប្អូនក៏អានឃើញពាក្យដដែល។',
      question: 'ចន្លោះពីទូរសព្ទមួយទៅទូរសព្ទមួយទៀត តើសារនោះមានរូបរាងបែបណា?',
      sections: [
        { heading: 'សារតែមួយ ទម្រង់ពីរ', paragraphs: [
          'ក្នុងការជជែកដែលមានការបម្លែងសារជាកូដសម្ងាត់ពីចុងម្ខាងទៅចុងម្ខាង ទូរសព្ទសុភាបម្លែងពាក្យទាំងនោះទៅជាទិន្នន័យដែលមើលទៅគ្មានន័យសម្រាប់អ្នកដែលគ្មានសោត្រឹមត្រូវ។ ការបម្លែងនេះហៅថា Encryption។',
          'ពាក្យដែលសុភាវាយជាសារដើម (Plaintext)។ ក្រោយពេលបម្លែង យើងបានសារជាកូដសម្ងាត់ (Ciphertext)។ ទូរសព្ទប្អូនប្រើសោត្រឹមត្រូវដើម្បីទាញយកពាក្យដើមមកវិញ។ ជំហាននេះហៅថាការដោះកូដសម្ងាត់ (Decryption)។'
        ] },
        { heading: 'តើសោមានតួនាទីអ្វី?', paragraphs: [
          'ស្រមៃថាមានមេសោពីរដែលមើលទៅដូចគ្នាបេះបិទ ប៉ុន្តែប្រើកូនសោផ្សេងគ្នា។ ទោះយើងដឹងថាមេសោប្រភេទនេះដំណើរការយ៉ាងណា ក៏មិនមានន័យថាយើងមានកូនសោសម្រាប់ចាក់បើកវាដែរ។',
          'ក្នុងកុំព្យូទ័រ សោជាទិន្នន័យដែលជួយកំណត់របៀបបម្លែងសារ។ គេអាចផ្សព្វផ្សាយវិធីបម្លែងសារទំនើបឱ្យគ្រប់គ្នាដឹង ហើយរក្សាសោដែលត្រូវប្រើដើម្បីអានសារឯកជនជាការសម្ងាត់។'
        ] },
        { heading: 'អាថ៌កំបាំងនៅតែអាចបែកការ', paragraphs: [
          'ប្អូនប្រុសទុកទូរសព្ទលើតុបាយ។ អេក្រង់ភ្លឺឡើង។ ម៉ាក់ក៏ឃើញសារថា «ទៅយកនំម៉ោងប្រាំណា៎»។',
          'ការបម្លែងសារជាកូដសម្ងាត់បានការពារសារតាមផ្លូវ។ ពេលទូរសព្ទបង្ហាញពាក្យដើមវិញ អ្នកណាដែលមើលអេក្រង់ក៏អាចអានបានដែរ។ ពេលគិតពីភាពឯកជន យើងគួរសួរថា តើការការពារចាប់ផ្ដើមនៅត្រង់ណា ហើយចប់នៅត្រង់ណា?'
        ] }
      ]
    },
    learn: { kind: 'ការសាកល្បង', teaser: 'សាកប្ដូរសោ ហើយមើលថានិមិត្តសញ្ញាប្រែប្រួលយ៉ាងដូចម្ដេច។' },
    diagram: ['ពាក្យដើម', 'ទិន្នន័យជាកូដសម្ងាត់', 'ពាក្យដើម'],
    caption: 'រូបបង្ហាញសាមញ្ញ។ ចំណុចទាំងនេះតំណាងឱ្យទិន្នន័យជាកូដសម្ងាត់។'
  }
}
