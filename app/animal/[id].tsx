import { Image, StyleSheet, View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { useLocalSearchParams, Link } from 'expo-router';

const animalData = `Animal Name,Cute Name,Real-World Habitat,Myth About the Animal,Current Population / Conservation Status
Lion,Leo,African savannas, grasslands, and forests,It is said that the lion's majestic mane was woven from the rays of the sun, gifted to it by a sun god to signify its role as the king of the beasts.,Population: 20000-25000 (decreasing) / Vulnerable
Elephant,Ellie,African savannas and forests; Asian forests and grasslands,"In ancient lore, the elephant's long trunk was seen as a way to gather wisdom from the clouds, making it a living embodiment of memory and sagacity.",Population: African (415000 decreasing) & Asian (40000-50000 decreasing) / Endangered & Critically Endangered
Red Panda,Rory,Eastern Himalayas and southwestern China,A mischievous forest spirit once cloaked itself in the colors of the autumn leaves and the shadows of the trees to guard a hidden mountain spring. That spirit is now known as the red panda.,Population: ~10000 (decreasing) / Endangered
Giraffe,Gigi,African savannas and open woodlands,Long ago, the giraffe wished to reach the highest branches to see the stars up close. A celestial being stretched its neck, granting its wish and creating the tallest creature on earth.,Population: ~117000 (decreasing) / Vulnerable
Hippo,Homer,Rivers and lakes of sub-Saharan Africa,It is said that the hippo was once a land-dweller that angered a river deity. The deity cursed it to live forever in the water, only allowed to graze on land under the cover of night.,Population: 115000-130000 (decreasing) / Vulnerable
Koala,Koa,Eucalyptus forests of eastern Australia,The koala's sleepy nature is a gift from a Dreamtime spirit. The spirit tasked the koala with being the guardian of peaceful sleep, and it must rest often to be ready for its nightly duty.,Population: 100000-500000 (decreasing) / Vulnerable
Unicorn,Sparkle,Fictional, but often associated with Scottish Highlands,"The unicorn, a symbol of purity and power, is Scotland's national animal. The myth says that its horn, the alicorn, can purify water and heal the sick, making it a sacred protector of the land.",A magical creature; its population cannot be counted using traditional tools.
Monkey,Miko,Tropical and subtropical forests across Africa, Asia, and the Americas,"In jungle folklore, the monkey's boundless energy and quick wits were a gift from the wind spirit, allowing them to swing through the trees as fast as a breeze.",Population: Varies widely by species, no single count (many decreasing) / Varies widely by species
Tiger,Toby,Forests and grasslands of Asia,The tiger's stripes are not just patterns, but the shadows of the forest itself, etched onto its fur by a guardian spirit to make it a silent and powerful hunter of the night.,Population: ~3,900 (increasing in some areas) / Endangered
Zebra,Ziggy,African savannas and grasslands,"A myth tells of the zebra, originally a pure white horse, which was in a great fire. It ran so fast that the smoke and soot from the fire scorched stripes onto its coat, creating its unique pattern.",Population: ~500000 (decreasing for some species) / Varies by species
Penguin,Penny,Coastal areas of the Southern Hemisphere and Antarctica,"Once a flying bird, the penguin gave up its ability to soar through the air to gain the skill to ""fly"" through the icy water, becoming the master of the sea.",Population: Varies widely by species, no single count (many decreasing) / Varies widely by species
Fox,Flicker,Widespread across the Northern Hemisphere,The fox is said to be a cunning spirit that can walk between the mortal world and the spirit world, using its intelligence to outsmart both hunters and spirits.,Population: 6.9-9.9 million (stable) / Least Concern
Panda,Pip,Mountain ranges of central China,A legend tells that the panda was once all white, but after a tragic event, it wore a mourning sash of black. The black fur clung to its eyes and ears, a permanent mark of its sorrow.,Population: 1,864 (increasing) / Vulnerable
Snake,Slinky,Widespread across the globe except Antarctica and some islands,"The snake's ability to shed its skin is not just a biological process, but a sign of immortality and rebirth, a gift from the Earth itself that allows it to live many lives.",Population: No single count available due to thousands of species / Varies widely by species
Bear,Barnaby,Forests, mountains, and arctic tundra across the Northern Hemisphere,A myth says that the bear's hibernation is not just sleep, but a journey into the underworld to commune with the spirits of the earth, returning in spring with ancient wisdom.,Population: Varies widely by species, no single count / Varies widely by species
Turtle,Shelly,Widespread in oceans, rivers, and land habitats globally,The turtle is a world-carrier, an ancient being that holds the earth on its back. The markings on its shell are a map of the land and sea, gifted to it by the creator.,Population: No single count due to thousands of species / Varies widely by species
Squirrel,Squeaky,Widespread in wooded areas across the globe,A tiny forest god gave the squirrel a magical acorn that contained the memory of all the forest's secrets. That's why squirrels are so busy hiding nuts, to protect the forest's knowledge.,Population: No single count, but likely in the millions or billions / Least Concern
Sheep,Woolly,Domesticated worldwide; wild species in mountains and moorlands,The sheep's wool was a gift from the clouds, a soft, warm fleece given to it by a cloud spirit to keep it warm in the cold mountain winds.,Population: ~1 billion (stable) / Domesticated
Flamingo,Fifi,Lakes and lagoons in Africa, Asia, and the Americas,"The flamingo was once white, but a mythical firebird once soared over a great lake. The bird's vibrant colors fell into the water, and when the flamingo drank, it was blessed with the firebird's brilliant plumage.",Population: Varies by species, but likely in the millions (stable) / Varies by species
Beaver,Bucky,Rivers and lakes in North America and Europe,A powerful river spirit gifted the beaver with a magical tail and sharp teeth, tasking it with building dams to create a safe haven for all creatures of the water.,Population: ~10-15 million (increasing) / Least Concern
Badger,Rocky,Widespread in forested areas and grasslands of the Northern Hemisphere,A myth says that the badger's strong claws and tough skin were given to it by an earth deity to help it protect the entrances to the underworld, making it a fierce guardian.,Population: ~400000 in the UK alone (stable) / Least Concern
Mouse,Minnie,Widespread across all continents except Antarctica,"Mice are said to be the forest's tiny messengers, scampering along the ground to share secrets and whispers between the trees, which is why they are always so quick and busy.",Population: No single count; estimated to be in the billions / Least Concern
Arctic Fox,Snowy,Arctic tundra and coasts,The Arctic fox's white coat is said to be woven from threads of moonlight and fresh snow, a cloak given to it by a winter goddess to help it survive and hunt in the desolate cold.,Population: Varies; estimated to be in the hundreds of thousands (stable) / Least Concern
Owl,Ollie,Widespread in forests, deserts, and grasslands across the globe,The owl's exceptional vision and silent flight is a gift from a moon goddess, making it the keeper of the night's secrets and a symbol of wisdom.,Population: No single count due to vast number of species / Varies widely by species
Platypus,Pippin,Eastern Australia and Tasmania,"According to an Aboriginal myth, the platypus was created when a magical river spirit took a duck and a water rat and combined their forms, resulting in a unique and puzzling creature.",Population: Unknown, but estimated to be 30000-300000 (decreasing) / Near Threatened
Chameleon,Rango,Rainforests, deserts, and savannas of Africa, Asia, and and southern Europe,The chameleon's color-changing skin is not for camouflage, but a magical gift that allows it to reflect the emotions of the world around it, mirroring joy, sadness, and anger in its changing hues.,Population: No single count due to vast number of species / Varies widely by species
Skunk,Stinky,Forests, grasslands, and suburbs across North and South America,A trickster spirit once cursed the skunk with a foul odor to ward off anyone who would try to steal its berries, but the skunk learned to use it as a powerful defense.,Population: 1-1.5 million (stable) / Least Concern
Rabbit,Hoppy,Widespread across the globe in a variety of habitats,The rabbit is a symbol of fertility and new beginnings, a messenger of the spring goddess who is said to bring new life and abundance to the earth with its powerful leaps.,Population: No single count; estimated to be in the billions / Varies widely by species
Hedgehog,Spike,Forests, grasslands, and suburban areas of Europe, Asia, and Africa,"A hedgehog once begged the forest for protection. The trees gave it a cloak of sharp, protective spines, a gift that allows it to roll into an impenetrable ball and safely rest.",Population: ~1 million (decreasing) in the UK alone / Varies widely by species`;

const animals = [
  { id: 'lion1', name: 'Lion', image: require('@/assets/sprites/11.png'), facts: ['Lives in Africa', 'Roars loudly', 'Sleeps 20 hours a day'] },
  { id: 'elephant', name: 'Elephant', image: require('@/assets/sprites/12.png'), facts: ['Is the largest land animal', 'Has large ears', 'Eats plants'] },
  // Add other animals here
];

function getConservationStatus(animalName: string) {
  const rows = animalData.split('\r\n');
  for (const row of rows) {
    const [name, , , , status] = row.split(', ');
    if (name.toLowerCase() === animalName.toLowerCase()) {
      return status.split(' / ')[1];
    }
  }
  return 'Unknown';
}

function ConservationStatusBadge({ status }: { status: string }) {
    let backgroundColor = 'gray';
    switch (status) {
        case 'Vulnerable':
            backgroundColor = 'orange';
            break;
        case 'Endangered':
            backgroundColor = 'red';
            break;
        case 'Critically Endangered':
            backgroundColor = 'darkred';
            break;
        case 'Least Concern':
            backgroundColor = 'green';
            break;
    }

    return (
        <View style={[styles.badge, { backgroundColor }]}>
            <Text style={styles.badgeText}>{status}</Text>
        </View>
    );
}

export default function AnimalDetail() {
  const { id } = useLocalSearchParams();
  const animal = animals.find(a => a.id === id);

  if (!animal) {
    return <Text>Animal not found!</Text>;
  }

  const conservationStatus = getConservationStatus(animal.name);

  return (
    <View style={styles.container}>
        <ImageBackground
        source={require('@/assets/sprites/book.png')}
        style={styles.bookBackground}
        resizeMode="stretch">
            <View style={styles.pageContainer}>
                <View style={styles.leftPage}>
                    <Image source={animal.image} style={styles.animalImage} />
                    <Text style={styles.title}>Meet {animal.name}!</Text>
                    <View style={styles.factsContainer}>
                        {animal.facts.map((fact, index) => (
                            <Text key={index} style={styles.fact}>• {fact}</Text>
                        ))}
                    </View>
                </View>
                <View style={styles.rightPage}>
                    <ConservationStatusBadge status={conservationStatus} />
                    <Link href={{ pathname: "/camera/[id]", params: { id: animal.id } }} asChild>
                        <TouchableOpacity style={styles.cameraButton}>
                            <ImageBackground source={require('@/assets/sprites/frame.png')} style={styles.cameraButtonBackground}>
                                <Image source={animal.image} style={styles.cameraButtonImage} />
                            </ImageBackground>
                            <Text style={styles.cameraButtonText}>VIEW WORLD AS {animal.name.toUpperCase()}</Text>
                        </TouchableOpacity>
                    </Link>
                </View>
            </View>
        </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A1CEDC',
  },
  bookBackground: {
    flex: 1,
    marginTop: 50,
    marginBottom: 20
  },
  pageContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  leftPage: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  rightPage: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  animalImage: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#5C3A21',
  },
  factsContainer: {
    alignSelf: 'flex-start',
  },
  fact: {
      fontSize: 16,
      color: '#5C3A21',
      marginBottom: 5,
  },
  cameraButton: {
    alignItems: 'center',
  },
  cameraButtonBackground: {
      width: 150,
      height: 150,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 10,
  },
  cameraButtonImage: {
      width: 100,
      height: 100,
      resizeMode: 'contain',
  },
  cameraButtonText: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#5C3A21',
      backgroundColor: '#F5E6CC',
      paddingVertical: 10,
      paddingHorizontal: 15,
      borderRadius: 20,
      borderWidth: 2,
      borderColor: '#5C3A21',
      textAlign: 'center',
  },
  badge: {
      paddingVertical: 5,
      paddingHorizontal: 10,
      borderRadius: 15,
      marginBottom: 10,
  },
  badgeText: {
      color: 'white',
      fontWeight: 'bold',
  }
});