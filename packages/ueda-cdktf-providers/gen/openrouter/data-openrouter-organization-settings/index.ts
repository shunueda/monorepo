// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/data-sources/organization_settings
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface DataOpenrouterOrganizationSettingsConfig extends cdktf.TerraformMetaArguments {
}
export interface DataOpenrouterOrganizationSettingsApiKeyTagPolicy {
}

export function dataOpenrouterOrganizationSettingsApiKeyTagPolicyToTerraform(struct?: DataOpenrouterOrganizationSettingsApiKeyTagPolicy): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterOrganizationSettingsApiKeyTagPolicyToHclTerraform(struct?: DataOpenrouterOrganizationSettingsApiKeyTagPolicy): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterOrganizationSettingsApiKeyTagPolicyOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataOpenrouterOrganizationSettingsApiKeyTagPolicy | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterOrganizationSettingsApiKeyTagPolicy | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // is_admin_defined_keys_only - computed: true, optional: false, required: false
  public get isAdminDefinedKeysOnly() {
    return this.getBooleanAttribute('is_admin_defined_keys_only');
  }

  // is_tags_required_on_new_keys - computed: true, optional: false, required: false
  public get isTagsRequiredOnNewKeys() {
    return this.getBooleanAttribute('is_tags_required_on_new_keys');
  }

  // required_tag_keys - computed: true, optional: false, required: false
  public get requiredTagKeys() {
    return this.getListAttribute('required_tag_keys');
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/data-sources/organization_settings openrouter_organization_settings}
*/
export class DataOpenrouterOrganizationSettings extends cdktf.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_organization_settings";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a DataOpenrouterOrganizationSettings resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataOpenrouterOrganizationSettings to import
  * @param importFromId The id of the existing DataOpenrouterOrganizationSettings that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/data-sources/organization_settings#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataOpenrouterOrganizationSettings to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_organization_settings", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/data-sources/organization_settings openrouter_organization_settings} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataOpenrouterOrganizationSettingsConfig = {}
  */
  public constructor(scope: Construct, id: string, config: DataOpenrouterOrganizationSettingsConfig = {}) {
    super(scope, id, {
      terraformResourceType: 'openrouter_organization_settings',
      terraformGeneratorMetadata: {
        providerName: 'openrouter',
        providerVersion: '0.3.511'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // api_key_tag_policy - computed: true, optional: false, required: false
  private _apiKeyTagPolicy = new DataOpenrouterOrganizationSettingsApiKeyTagPolicyOutputReference(this, "api_key_tag_policy");
  public get apiKeyTagPolicy() {
    return this._apiKeyTagPolicy;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // is_filtered_model_catalog_enabled - computed: true, optional: false, required: false
  public get isFilteredModelCatalogEnabled() {
    return this.getBooleanAttribute('is_filtered_model_catalog_enabled');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
    };
    return attrs;
  }
}
