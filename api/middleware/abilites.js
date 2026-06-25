import { AbilityBuilder, createMongoAbility } from "@casl/ability";

export const defineAbilitiesFor = (user) => {
  const { can, cannot, build } = new AbilityBuilder(createMongoAbility);

  if (user?.role === "admin") {
    can("manage", "all");
  } else {
    can("read", "products");
  }

  return build();
};

export const attachAbilities = (req, res, next) => {
  req.ability = defineAbilitiesFor(req.user || {});
  next();
};
