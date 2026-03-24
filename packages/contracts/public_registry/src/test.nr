use crate::PublicRegistry;
use aztec::test::helpers::test_environment::TestEnvironment;

#[test]
unconstrained fn test_deploy_and_read_owner() {
    let mut env = TestEnvironment::new();
    let owner = env.create_light_account();

    let initializer = PublicRegistry::interface().constructor(owner);
    let contract_address =
        env.deploy("PublicRegistry").with_public_initializer(owner, initializer);

    let read_owner: AztecAddress =
        env.view_public(PublicRegistry::at(contract_address).get_owner());
    assert(read_owner == owner);
}
