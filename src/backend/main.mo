import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Array "mo:core/Array";
import Time "mo:core/Time";
import VarArray "mo:core/VarArray";

actor {
  type Fact = {
    id : Nat;
    title : Text;
    body : Text;
    category : Text;
    imageUrl : Text;
  };

  let factsArray : [var Fact] = VarArray.repeat<Fact>(
    {
      id = 0;
      title = "Placeholder";
      body = "Fact body";
      category = "Unknown";
      imageUrl = "";
    },
    12,
  );

  func initializeFacts() {
    factsArray[0] := {
      id = 0;
      title = "Bananas are berries";
      body = "Despite their name, bananas are classified as berries, while strawberries are not!";
      category = "Nature";
      imageUrl = "https://example.com/banana.jpg";
    };
    factsArray[1] := {
      id = 1;
      title = "Honey never spoils";
      body = "Archaeologists have found edible honey in ancient Egyptian tombs that is over 3,000 years old!";
      category = "Nature";
      imageUrl = "https://example.com/honey.jpg";
    };
    factsArray[2] := {
      id = 2;
      title = "Venus rotates backwards";
      body = "Venus is the only planet that rotates clockwise, opposite to most other planets in our solar system.";
      category = "Space";
      imageUrl = "https://example.com/venus.jpg";
    };
    factsArray[3] := {
      id = 3;
      title = "Octopuses have three hearts";
      body = "Two hearts pump blood to the gills, while the third pumps it to the rest of the body.";
      category = "Nature";
      imageUrl = "https://example.com/octopus.jpg";
    };
    factsArray[4] := {
      id = 4;
      title = "Dolphins have names";
      body = "Dolphins use unique whistles to identify and call each other, similar to calling a name!";
      category = "Nature";
      imageUrl = "https://example.com/dolphin.jpg";
    };
    factsArray[5] := {
      id = 5;
      title = "Pluto is smaller than the Moon";
      body = "Pluto is one-sixth the width of Earth. Our moon, by comparison, is more than a fourth the width of Earth.";
      category = "Space";
      imageUrl = "https://example.com/pluto.jpg";
    };
    factsArray[6] := {
      id = 6;
      title = "First heart transplant";
      body = "The first successful human heart transplant was performed in 1967 by Dr. Christiaan Barnard.";
      category = "Science";
      imageUrl = "https://example.com/heart.jpg";
    };
    factsArray[7] := {
      id = 7;
      title = "Mount Everest grows";
      body = "Mount Everest grows about 4 millimeters higher every year due to geological uplift.";
      category = "Nature";
      imageUrl = "https://example.com/everest.jpg";
    };
    factsArray[8] := {
      id = 8;
      title = "World's largest living structure";
      body = "The Great Barrier Reef in Australia is the world's largest living structure and can be seen from space.";
      category = "Nature";
      imageUrl = "https://example.com/reef.jpg";
    };
    factsArray[9] := {
      id = 9;
      title = "Human body makes new skeleton";
      body = "Every 10 years, the human body replaces its entire skeleton with new bone tissue.";
      category = "Science";
      imageUrl = "https://example.com/skeleton.jpg";
    };
    factsArray[10] := {
      id = 10;
      title = "Sun's weight";
      body = "The Sun accounts for 99.86% of the mass in our solar system. It weighs about 330,000 times more than Earth.";
      category = "Space";
      imageUrl = "https://example.com/sun.jpg";
    };
    factsArray[11] := {
      id = 11;
      title = "High-five origin";
      body = "The origin of the high five is widely believed to have occurred at a professional baseball game in 1977.";
      category = "History";
      imageUrl = "https://example.com/highfive.jpg";
    };
  };

  initializeFacts();

  public query func getAllFacts() : async [Fact] {
    factsArray.toArray();
  };

  public query func getFactsByCategory(category : Text) : async [Fact] {
    factsArray.toArray().filter(func(fact) { Text.equal(fact.category, category) });
  };

  public query func getFactOfTheDay() : async Fact {
    let dayNumber = Int.abs(Time.now() / 86_400_000_000_000) % 12;
    factsArray[dayNumber];
  };

  public query func getRandomFact() : async Fact {
    let nanoSeconds = Int.abs(Time.now()) % factsArray.size();
    factsArray[nanoSeconds];
  };
};
